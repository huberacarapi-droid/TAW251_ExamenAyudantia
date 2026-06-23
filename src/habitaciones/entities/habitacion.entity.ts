import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { Reserva } from '../../reservas/entities/reserva.entity';

export enum TipoHabitacion {
  INDIVIDUAL = 'individual',
  DOBLE = 'doble',
  SUITE = 'suite',
}

@Entity()
export class Habitacion {
  @ApiProperty({ example: 1, description: 'ID de la habitación' })
  @PrimaryGeneratedColumn()
  id!: number;

  @ApiProperty({ example: 101, description: 'Número de habitación' })
  @Column({ unique: true })
  numero!: number;

  @ApiProperty({ 
    enum: TipoHabitacion, 
    example: TipoHabitacion.DOBLE,
    description: 'Tipo de habitación'
  })
  @Column({
    type: 'enum',
    enum: TipoHabitacion,
    default: TipoHabitacion.INDIVIDUAL,
  })
  tipo!: TipoHabitacion;

  @ApiProperty({ example: 150.00, description: 'Precio por noche' })
  @Column('decimal', { precision: 10, scale: 2 })
  precioPorNoche!: number;

  @OneToMany(() => Reserva, (reserva) => reserva.habitacion)
  reservas!: Reserva[];
}