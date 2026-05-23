import { PartialType } from '@nestjs/mapped-types';
import { CreatePetDto } from './create-pet.dto';
import { IsEnum, IsOptional } from 'class-validator';
import { PetStatus } from '../../common/enums/pet-status.enum';

export class UpdatePetDto extends PartialType(CreatePetDto) {
  @IsOptional()
  @IsEnum(PetStatus)
  status?: PetStatus;
}
