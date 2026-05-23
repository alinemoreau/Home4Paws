import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Query,
  UseGuards,
} from '@nestjs/common';
import { PetsService } from './pets.service';
import { CreatePetDto } from './dto/create-pet.dto';
import { UpdatePetDto } from './dto/update-pet.dto';
import { PetQueryDto } from './dto/pet-query.dto';
import { Pet } from './entities/pet.entity';
import { ApiKeyGuard } from '../common/guards/api-key.guard';
import { ReplacePetDto } from './dto/replace-pet.dto';

@Controller('pets')
export class PetsController {
  constructor(private readonly petsService: PetsService) {}

  @Get()
  async findAll(@Query() query: PetQueryDto): Promise<Pet[]> {
    return this.petsService.findAll(query);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number): Promise<Pet> {
    return this.petsService.findOne(id);
  }

  @UseGuards(ApiKeyGuard)
  @Get('admin/:id/with-adoptions')
  async getWithAdoptions(@Param('id', ParseIntPipe) id: number) {
    return this.petsService.getWithAdoptions(id);
  }

  @UseGuards(ApiKeyGuard)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() dto: CreatePetDto): Promise<Pet> {
    return this.petsService.create(dto);
  }

  @UseGuards(ApiKeyGuard)
  @Put(':id')
  @HttpCode(HttpStatus.OK)
  async replace(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReplacePetDto,
  ): Promise<Pet> {
    return this.petsService.replace(id, dto);
  }

  @UseGuards(ApiKeyGuard)
  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  async updatePartial(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePetDto,
  ): Promise<Pet> {
    return this.petsService.updatePartial(id, dto);
  }

  @UseGuards(ApiKeyGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.petsService.delete(id);
  }
}
