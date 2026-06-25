import { OpportunityStage } from '@prisma/client';
import { Type } from 'class-transformer';
import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
} from 'class-validator';

export class CreateOpportunityDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  amount: number;

  @IsDateString()
  expectedCloseDate: string;

  @IsEnum(OpportunityStage)
  stage: OpportunityStage;

  @IsString()
  @IsNotEmpty()
  clientId: string;
}
