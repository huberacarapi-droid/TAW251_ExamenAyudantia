// src/habitaciones/habitaciones.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Habitacion } from './entities/habitacion.entity';
import { CreateHabitacionDto } from './dto/create-habitacion.dto';
import { UpdateHabitacionDto } from './dto/update-habitacion.dto';

@Injectable()
export class HabitacionesService {
  constructor(
    @InjectRepository(Habitacion)
    private habitacionRepository: Repository<Habitacion>,
  ) {}

  async create(createHabitacionDto: CreateHabitacionDto): Promise<Habitacion> {
    const habitacion = this.habitacionRepository.create(createHabitacionDto);
    return await this.habitacionRepository.save(habitacion);
  }

  async findAll(): Promise<Habitacion[]> {
    // ✅ FORMA CORRECTA (TypeORM 0.3+)
    return await this.habitacionRepository.find({
      relations: {
        reservas: true,  // Usar objeto en lugar de array
      },
    });
  }

  async findOne(id: number): Promise<Habitacion> {
    const habitacion = await this.habitacionRepository.findOne({
      where: { id },
      relations: {
        reservas: true,  // Usar objeto en lugar de array
      },
    });
    if (!habitacion) {
      throw new NotFoundException(`Habitación con ID ${id} no encontrada`);
    }
    return habitacion;
  }

  async update(id: number, updateHabitacionDto: UpdateHabitacionDto): Promise<Habitacion> {
    const habitacion = await this.findOne(id);
    Object.assign(habitacion, updateHabitacionDto);
    return await this.habitacionRepository.save(habitacion);
  }

  async remove(id: number): Promise<void> {
    const result = await this.habitacionRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Habitación con ID ${id} no encontrada`);
    }
  }
}