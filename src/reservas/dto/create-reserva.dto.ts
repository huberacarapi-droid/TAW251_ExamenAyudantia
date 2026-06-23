import { ApiProperty } from '@nestjs/swagger';
import { IsDateString, IsInt, IsPositive, IsString, MinLength } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateReservaDto {
  @ApiProperty({ example: 'Juan Pérez', description: 'Nombre del cliente' })
  @IsString()
  @MinLength(3)
  nombreCliente!: string;

  @ApiProperty({ example: '2026-06-01', description: 'Fecha de inicio (YYYY-MM-DD)' })
  @IsDateString()
  fechaInicio!: Date;

  @ApiProperty({ example: '2026-06-05', description: 'Fecha de fin (YYYY-MM-DD)' })
  @IsDateString()
  fechaFin!: Date;

  @ApiProperty({ example: 1, description: 'ID de la habitación' })
  @IsInt()
  @IsPositive()
  habitacionId!: number;
}