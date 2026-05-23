import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PetSpecies } from '../../common/enums/pet-species.enum';
import { PetStatus } from '../../common/enums/pet-status.enum';

const SEX_VALUES = ['M', 'F', 'UNKNOWN'] as const;
const SIZE_VALUES = ['SMALL', 'MEDIUM', 'LARGE'] as const;

export class CreatePetDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEnum(PetSpecies)
  species: PetSpecies;

  @IsOptional()
  @IsString()
  breed?: string;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(40)
  age: number;

  @IsString()
  @IsNotEmpty()
  sex: (typeof SEX_VALUES)[number];

  @IsString()
  @IsNotEmpty()
  size: (typeof SIZE_VALUES)[number];

  @IsOptional()
  @IsString()
  description?: string;

  @IsString()
  imageUrl: string;

  @IsOptional()
  @IsUrl(
    { require_protocol: true },
    { message: 'photoUrl must be a valid URL (include http/https)' },
  )
  photoUrl?: string;

  @IsOptional()
  @IsEnum(PetStatus)
  status?: PetStatus;
}
