import { ClientType } from '@prisma/client';
import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  ValidateIf,
} from 'class-validator';

export class CreateClientDto {
  @IsEnum(ClientType)
  type: ClientType;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  notes?: string;

  @ValidateIf((dto: CreateClientDto) => dto.type === ClientType.COMPANY)
  @IsString()
  @IsNotEmpty()
  companyName?: string;

  @IsOptional()
  @IsString()
  companyRegistrationNumber?: string;

  @IsOptional()
  @IsString()
  contactPersonName?: string;

  @ValidateIf((dto: CreateClientDto) => dto.type === ClientType.INDIVIDUAL)
  @IsString()
  @IsNotEmpty()
  firstName?: string;

  @ValidateIf((dto: CreateClientDto) => dto.type === ClientType.INDIVIDUAL)
  @IsString()
  @IsNotEmpty()
  lastName?: string;
}
