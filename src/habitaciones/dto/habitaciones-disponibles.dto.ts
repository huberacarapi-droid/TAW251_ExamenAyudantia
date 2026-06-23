import {
  IsDateString,
  IsEnum,
  IsOptional,
} from 'class-validator';
import { TipoHabitacion } from '../entities/habitacion.entity';

export class HabitacionesDisponiblesDto {

  @IsDateString()
  desde!: string;

  @IsDateString()
  hasta!: string;

  @IsOptional()
  @IsEnum(TipoHabitacion)
  tipo?: TipoHabitacion;

}