import { Module } from '@nestjs/common';
import { AdoptionsService } from './adoptions.service';
import { AdoptionsController } from './adoptions.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdoptionRequest } from './entities/adoption.entity';
import { PetsModule } from '../pets/pets.module';
import { Pet } from '../pets/entities/pet.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AdoptionRequest, Pet]), PetsModule],
  providers: [AdoptionsService],
  controllers: [AdoptionsController],
})
export class AdoptionsModule {}
