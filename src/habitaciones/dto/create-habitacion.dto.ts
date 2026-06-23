import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNumber, IsPositive, Min } from 'class-validator';
import { TipoHabitacion } from '../entities/habitacion.entity';

export class CreateHabitacionDto {
  @ApiProperty({ example: 101, description: 'Número de habitación' })
  @IsNumber()
  @IsPositive()
  numero!: number;

  @ApiProperty({ 
    enum: TipoHabitacion, 
    example: TipoHabitacion.DOBLE 
  })
  @IsEnum(TipoHabitacion)
  tipo!: TipoHabitacion;

  @ApiProperty({ example: 150.00, description: 'Precio por noche' })
  @IsNumber()
  @Min(0)
  precioPorNoche!: number;
}