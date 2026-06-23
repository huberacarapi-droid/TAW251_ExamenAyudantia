import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReservasService } from './reservas.service';
import { ReservasController } from './reservas.controller';
import { Habitacion } from '../habitaciones/entities/habitacion.entity';
import { Reserva } from './entities/reserva.entity';
import { HabitacionesModule } from '../habitaciones/habitaciones.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Reserva,
      Habitacion, HabitacionesModule
    ])
  ],
  controllers: [ReservasController],
  providers: [ReservasService],
})
export class ReservasModule {}
