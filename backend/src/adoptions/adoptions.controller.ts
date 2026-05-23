import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AdoptionsService } from './adoptions.service';
import { CreateAdoptionDto } from './dto/create-adoption.dto';
import { ApiKeyGuard } from '../common/guards/api-key.guard';
import { AdoptionRequestStatus } from '../common/enums/adoption-request-status.enum';
import { UpdateAdoptionStatusDto } from './dto/update-adoption-status.dto';

@Controller('adoptions')
export class AdoptionsController {
  constructor(private readonly adoptionsService: AdoptionsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateAdoptionDto) {
    return this.adoptionsService.create(dto);
  }

  @UseGuards(ApiKeyGuard)
  @Get()
  findAll(
    @Query('petId') petId?: string,
    @Query('status') status?: AdoptionRequestStatus,
  ) {
    return this.adoptionsService.findAll({
      petId: petId ? Number(petId) : undefined,
      status: status as AdoptionRequestStatus | undefined,
    });
  }

  @UseGuards(ApiKeyGuard)
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.adoptionsService.findOne(id);
  }

  @UseGuards(ApiKeyGuard)
  @Patch(':id/status')
  @HttpCode(HttpStatus.OK)
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateAdoptionStatusDto,
  ) {
    return this.adoptionsService.updateStatus(id, dto);
  }
}
