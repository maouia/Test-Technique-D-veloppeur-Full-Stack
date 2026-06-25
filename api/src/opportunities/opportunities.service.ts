import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOpportunityDto } from './dto/create-opportunity.dto';
import { ListOpportunitiesQueryDto } from './dto/list-opportunities-query.dto';
import { UpdateOpportunityDto } from './dto/update-opportunity.dto';
import { mapOpportunity } from './opportunities.mapper';

@Injectable()
export class OpportunitiesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: ListOpportunitiesQueryDto) {
    const page = query.page ?? 1;
    const pageSize = query.pageSize ?? 10;

    const where: Prisma.OpportunityWhereInput = {
      ...(query.stage ? { stage: query.stage } : {}),
      ...(query.clientType ? { client: { type: query.clientType } } : {}),
    };

    const [items, total] = await this.prisma.$transaction([
      this.prisma.opportunity.findMany({
        where,
        include: { client: true },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      this.prisma.opportunity.count({ where }),
    ]);

    return {
      items: items.map(mapOpportunity),
      total,
      page,
      pageSize,
    };
  }

  async findOne(id: string) {
    const opportunity = await this.prisma.opportunity.findUnique({
      where: { id },
      include: { client: true },
    });

    if (!opportunity) {
      throw new NotFoundException({
        statusCode: 404,
        message: 'Opportunity not found',
        error: 'Not Found',
      });
    }

    return mapOpportunity(opportunity);
  }

  async create(dto: CreateOpportunityDto) {
    await this.ensureClientExists(dto.clientId);

    const opportunity = await this.prisma.opportunity.create({
      data: {
        clientId: dto.clientId,
        title: dto.title,
        amount: new Prisma.Decimal(dto.amount),
        expectedCloseDate: new Date(dto.expectedCloseDate),
        stage: dto.stage,
        lastStageChangeAt: new Date(),
      },
      include: { client: true },
    });

    return mapOpportunity(opportunity);
  }

  async update(id: string, dto: UpdateOpportunityDto) {
    const existing = await this.prisma.opportunity.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new NotFoundException({
        statusCode: 404,
        message: 'Opportunity not found',
        error: 'Not Found',
      });
    }

    if (dto.clientId) {
      await this.ensureClientExists(dto.clientId);
    }

    const stageChanged = dto.stage && dto.stage !== existing.stage;

    const opportunity = await this.prisma.opportunity.update({
      where: { id },
      data: {
        ...(dto.clientId ? { clientId: dto.clientId } : {}),
        ...(dto.title ? { title: dto.title } : {}),
        ...(dto.amount !== undefined
          ? { amount: new Prisma.Decimal(dto.amount) }
          : {}),
        ...(dto.expectedCloseDate
          ? { expectedCloseDate: new Date(dto.expectedCloseDate) }
          : {}),
        ...(dto.stage ? { stage: dto.stage } : {}),
        ...(stageChanged ? { lastStageChangeAt: new Date() } : {}),
      },
      include: { client: true },
    });

    return mapOpportunity(opportunity);
  }

  async remove(id: string) {
    try {
      await this.prisma.opportunity.delete({ where: { id } });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException({
          statusCode: 404,
          message: 'Opportunity not found',
          error: 'Not Found',
        });
      }

      throw error;
    }

    return undefined;
  }

  private async ensureClientExists(clientId: string) {
    const client = await this.prisma.client.findUnique({
      where: { id: clientId },
      select: { id: true },
    });

    if (!client) {
      throw new NotFoundException({
        statusCode: 404,
        message: 'Client not found',
        error: 'Not Found',
      });
    }
  }
}
