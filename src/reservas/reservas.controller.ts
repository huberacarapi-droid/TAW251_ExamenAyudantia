import { Controller, Get, Post, Body, Patch, Param, Query, BadRequestException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam, ApiQuery } from '@nestjs/swagger';
import { ReservasService } from './reservas.service';
import { CreateReservaDto } from './dto/create-reserva.dto';
import { UpdateReservaEstadoDto } from './dto/update-reserva-estado.dto';
import { Reserva } from './entities/reserva.entity';
import { Habitacion } from '../habitaciones/entities/habitacion.entity';

@ApiTags('Reservas')
@Controller('reservas')
export class ReservasController {
  constructor(private readonly reservasService: ReservasService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva reserva con validación de fechas' })
  @ApiResponse({ status: 201, description: 'Reserva creada exitosamente', type: Reserva })
  @ApiResponse({ status: 400, description: 'Datos inválidos o conflicto de fechas' })
  create(@Body() createReservaDto: CreateReservaDto): Promise<Reserva> {
    return this.reservasService.create(createReservaDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las reservas' })
  @ApiResponse({ status: 200, description: 'Lista de reservas', type: [Reserva] })
  findAll(): Promise<Reserva[]> {
    return this.reservasService.findAll();
  }

  @Get('disponibles')
  @ApiOperation({ summary: 'Obtener habitaciones disponibles en un rango de fechas' })
  @ApiQuery({ name: 'desde', required: true, example: '2026-06-01', description: 'Fecha de inicio (YYYY-MM-DD)' })
  @ApiQuery({ name: 'hasta', required: true, example: '2026-06-05', description: 'Fecha de fin (YYYY-MM-DD)' })
  @ApiQuery({ name: 'tipo', required: false, example: 'suite', description: 'Tipo de habitación (opcional)' })
  @ApiResponse({ status: 200, description: 'Habitaciones disponibles', type: [Habitacion] })
  @ApiResponse({ status: 400, description: 'Fechas inválidas' })
  findDisponibles(
    @Query('desde') desde?: string,
    @Query('hasta') hasta?: string,
    @Query('tipo') tipo?: string,
  ): Promise<Habitacion[]> {
    if (!desde || !hasta) {
      throw new BadRequestException('Los parámetros "desde" y "hasta" son requeridos');
    }
    return this.reservasService.findDisponibles(desde, hasta, tipo);
  }

  @Patch(':id/estado')
  @ApiOperation({ summary: 'Cambiar estado de una reserva (confirmar/cancelar)' })
  @ApiParam({ name: 'id', description: 'ID de la reserva' })
  @ApiResponse({ status: 200, description: 'Estado actualizado', type: Reserva })
  @ApiResponse({ status: 404, description: 'Reserva no encontrada' })
  @ApiResponse({ status: 400, description: 'Conflicto al confirmar reserva' })
  cambiarEstado(
    @Param('id') id: string,
    @Body() updateReservaEstadoDto: UpdateReservaEstadoDto,
  ): Promise<Reserva> {
    return this.reservasService.cambiarEstado(+id, updateReservaEstadoDto);
  }
}