import { ApiProperty } from '@nestjs/swagger';
import { IsEnum } from 'class-validator';
import { EstadoReserva } from '../entities/reserva.entity';

export class UpdateReservaEstadoDto {
  @ApiProperty({ 
    enum: EstadoReserva,
    example: EstadoReserva.CONFIRMADA,
    description: 'Nuevo estado de la reserva'
  })
  @IsEnum(EstadoReserva)
  estado!: EstadoReserva;
}