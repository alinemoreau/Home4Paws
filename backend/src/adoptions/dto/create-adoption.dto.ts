import {
  IsEmail,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
  IsString,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateAdoptionDto {
  @Type(() => Number)
  @IsInt()
  @Min(1)
  petId: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  userId?: number;

  @IsString()
  @IsNotEmpty()
  applicantName: string;

  @IsEmail()
  email: string;

  @IsPhoneNumber('US', { message: 'phone must be a valid US phone number' })
  phone: string;

  @IsOptional()
  @IsString()
  householdInfo?: string;

  @IsOptional()
  @IsString()
  message?: string;
}
