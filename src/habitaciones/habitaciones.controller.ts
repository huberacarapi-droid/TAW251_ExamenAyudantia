import { Controller, Get, Post, Body, Patch, Param, Delete, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiParam } from '@nestjs/swagger';
import { HabitacionesService } from './habitaciones.service';
import { CreateHabitacionDto } from './dto/create-habitacion.dto';
import { UpdateHabitacionDto } from './dto/update-habitacion.dto';
import { Habitacion } from './entities/habitacion.entity';

@ApiTags('Habitaciones')
@Controller('habitaciones')
export class HabitacionesController {
  constructor(private readonly habitacionesService: HabitacionesService) {}

  @Post()
  @ApiOperation({ summary: 'Crear una nueva habitación' })
  @ApiResponse({ status: 201, description: 'Habitación creada exitosamente', type: Habitacion })
  @ApiResponse({ status: 400, description: 'Datos inválidos' })
  create(@Body() createHabitacionDto: CreateHabitacionDto): Promise<Habitacion> {
    return this.habitacionesService.create(createHabitacionDto);
  }

  @Get()
  @ApiOperation({ summary: 'Obtener todas las habitaciones' })
  @ApiResponse({ status: 200, description: 'Lista de habitaciones', type: [Habitacion] })
  findAll(): Promise<Habitacion[]> {
    return this.habitacionesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener una habitación por ID' })
  @ApiParam({ name: 'id', description: 'ID de la habitación' })
  @ApiResponse({ status: 200, description: 'Habitación encontrada', type: Habitacion })
  @ApiResponse({ status: 404, description: 'Habitación no encontrada' })
  findOne(@Param('id') id: string): Promise<Habitacion> {
    return this.habitacionesService.findOne(+id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Actualizar una habitación' })
  @ApiParam({ name: 'id', description: 'ID de la habitación' })
  @ApiResponse({ status: 200, description: 'Habitación actualizada', type: Habitacion })
  @ApiResponse({ status: 404, description: 'Habitación no encontrada' })
  update(
    @Param('id') id: string,
    @Body() updateHabitacionDto: UpdateHabitacionDto,
  ): Promise<Habitacion> {
    return this.habitacionesService.update(+id, updateHabitacionDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Eliminar una habitación' })
  @ApiParam({ name: 'id', description: 'ID de la habitación' })
  @ApiResponse({ status: 204, description: 'Habitación eliminada' })
  @ApiResponse({ status: 404, description: 'Habitación no encontrada' })
  remove(@Param('id') id: string): Promise<void> {
    return this.habitacionesService.remove(+id);
  }
}