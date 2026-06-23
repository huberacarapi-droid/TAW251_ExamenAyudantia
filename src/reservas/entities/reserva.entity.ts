import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Habitacion } from '../../habitaciones/entities/habitacion.entity';

export enum EstadoReserva {
  PENDIENTE = 'pendiente',
  CONFIRMADA = 'confirmada',
  CANCELADA = 'cancelada',
}

@Entity()
export class Reserva {
  @ApiProperty({ example: 1, description: 'ID de la reserva' })
  @PrimaryGeneratedColumn()
  id!: number;

  @ApiProperty({ example: 'Juan Pérez', description: 'Nombre del cliente' })
  @Column()
  nombreCliente!: string;

  @ApiProperty({ example: '2026-06-01', description: 'Fecha de inicio' })
  @Column({ type: 'date' })
  fechaInicio!: Date;

  @ApiProperty({ example: '2026-06-05', description: 'Fecha de fin' })
  @Column({ type: 'date' })
  fechaFin!: Date;

  @ApiProperty({ 
    enum: EstadoReserva,
    example: EstadoReserva.PENDIENTE,
    description: 'Estado de la reserva'
  })
  @Column({
    type: 'enum',
    enum: EstadoReserva,
    default: EstadoReserva.PENDIENTE,
  })
  estado!: EstadoReserva;

  @ApiProperty({ example: 1, description: 'ID de la habitación' })
  @Column()
  habitacionId!: number;

  @ManyToOne(() => Habitacion, (habitacion) => habitacion.reservas)
  @JoinColumn({ name: 'habitacionId' })
  habitacion!: Habitacion;
}