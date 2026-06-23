import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In, Not } from 'typeorm';
import { Reserva, EstadoReserva } from './entities/reserva.entity';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { UpdateReservaEstadoDto } from './dto/update-reserva-estado.dto';
import { Habitacion } from '../habitaciones/entities/habitacion.entity';

@Injectable()
export class ReservasService {
  constructor(
    @InjectRepository(Reserva)
    private reservaRepository: Repository<Reserva>,
    @InjectRepository(Habitacion)
    private habitacionRepository: Repository<Habitacion>,
  ) {}

  private verificarCrucDeFechas(
    nuevaInicio: Date,
    nuevaFin: Date,
    reservasExistentes: Reserva[],
  ): boolean {
    // Condición de cruce: inicioN < finE AND finN > inicioE
    return reservasExistentes.some((reserva) => {
      const inicioE = new Date(reserva.fechaInicio);
      const finE = new Date(reserva.fechaFin);
      return nuevaInicio < finE && nuevaFin > inicioE;
    });
  }

  async create(createReservaDto: CreateReservaDto): Promise<Reserva> {
    const { fechaInicio, fechaFin, habitacionId } = createReservaDto;

    // Validar que fechaFin sea posterior a fechaInicio
    const inicio = new Date(fechaInicio);
    const fin = new Date(fechaFin);
    if (fin <= inicio) {
      throw new BadRequestException('La fecha de fin debe ser posterior a la fecha de inicio');
    }

    // Verificar que la habitación existe
    const habitacion = await this.habitacionRepository.findOne({
      where: { id: habitacionId },
    });
    if (!habitacion) {
      throw new NotFoundException(`Habitación con ID ${habitacionId} no encontrada`);
    }

    // Buscar reservas activas (pendientes o confirmadas) de la habitación
    const reservasActivas = await this.reservaRepository.find({
      where: {
        habitacionId,
        estado: In([EstadoReserva.PENDIENTE, EstadoReserva.CONFIRMADA]),
      },
    });

    // Verificar cruce de fechas
    if (this.verificarCrucDeFechas(inicio, fin, reservasActivas)) {
      throw new BadRequestException(
        'La habitación ya está reservada en el rango de fechas especificado',
      );
    }

    const reserva = this.reservaRepository.create(createReservaDto);
    reserva.fechaInicio = inicio;
    reserva.fechaFin = fin;
    return await this.reservaRepository.save(reserva);
  }

  async findAll(): Promise<Reserva[]> {
    return await this.reservaRepository.find({
      relations: {
        habitacion: true,
      },
    });
  }

  async findDisponibles(
    desde?: string,
    hasta?: string,
    tipo?: string,
  ): Promise<Habitacion[]> {
    // Construir query de habitaciones
    const queryBuilder = this.habitacionRepository.createQueryBuilder('habitacion');

    if (tipo) {
      queryBuilder.andWhere('habitacion.tipo = :tipo', { tipo });
    }

    // Si hay rango de fechas, filtrar habitaciones sin reservas que crucen
    if (desde && hasta) {
      const inicio = new Date(desde);
      const fin = new Date(hasta);

      if (fin <= inicio) {
        throw new BadRequestException('La fecha de fin debe ser posterior a la fecha de inicio');
      }

      // Subquery para obtener habitaciones con reservas que cruzan
      const subQuery = this.reservaRepository
        .createQueryBuilder('reserva')
        .select('reserva.habitacionId')
        .where('reserva.estado IN (:...estados)', {
          estados: [EstadoReserva.PENDIENTE, EstadoReserva.CONFIRMADA],
        })
        .andWhere('reserva.fechaInicio < :fin AND reserva.fechaFin > :inicio', {
          inicio,
          fin,
        });

      queryBuilder.andWhere(`habitacion.id NOT IN (${subQuery.getQuery()})`);
      queryBuilder.setParameters(subQuery.getParameters());
    }

    return await queryBuilder.getMany();
  }

  async cambiarEstado(id: number, updateReservaEstadoDto: UpdateReservaEstadoDto): Promise<Reserva> {
    const reserva = await this.reservaRepository.findOne({
      where: { id },
      relations: {
        habitacion: true,
      },
    });

    if (!reserva) {
      throw new NotFoundException(`Reserva con ID ${id} no encontrada`);
    }

    // Si se cancela, no necesita validaciones adicionales
    if (updateReservaEstadoDto.estado === EstadoReserva.CANCELADA) {
      reserva.estado = EstadoReserva.CANCELADA;
      return await this.reservaRepository.save(reserva);
    }

    // Si se confirma, verificar que no haya cruce con otras reservas confirmadas
    if (updateReservaEstadoDto.estado === EstadoReserva.CONFIRMADA) {
      const reservasActivas = await this.reservaRepository.find({
        where: {
          habitacionId: reserva.habitacionId,
          estado: EstadoReserva.CONFIRMADA,
          id: Not(id), // Excluir la reserva actual
        },
      });

      const inicio = new Date(reserva.fechaInicio);
      const fin = new Date(reserva.fechaFin);

      if (this.verificarCrucDeFechas(inicio, fin, reservasActivas)) {
        throw new BadRequestException(
          'No se puede confirmar la reserva porque hay conflicto con otra reserva confirmada',
        );
      }
    }

    reserva.estado = updateReservaEstadoDto.estado;
    return await this.reservaRepository.save(reserva);
  }
}