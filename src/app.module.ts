import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HabitacionesModule } from './habitaciones/habitaciones.module';
import { ReservasModule } from './reservas/reservas.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'admin',
      password: 'Admin.2026*',
      database: 'hotel_db',
      autoLoadEntities: true,
      synchronize: true,
    }),
    HabitacionesModule,
    ReservasModule,
  ],
})
export class AppModule {}