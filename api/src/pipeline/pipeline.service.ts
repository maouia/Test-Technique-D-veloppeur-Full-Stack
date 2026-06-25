import { Injectable } from '@nestjs/common';
import { OpportunityStage, Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

const OPEN_STAGES: OpportunityStage[] = [
  OpportunityStage.LEAD,
  OpportunityStage.QUALIFIED,
  OpportunityStage.PROPOSAL,
  OpportunityStage.NEGOTIATION,
];

@Injectable()
export class PipelineService {
  constructor(private readonly prisma: PrismaService) {}

  async getSummary() {
    const [aggregate, grouped] = await this.prisma.$transaction([
      this.prisma.opportunity.aggregate({
        where: { stage: { in: OPEN_STAGES } },
        _sum: { amount: true },
        _count: { _all: true },
      }),
      this.prisma.opportunity.groupBy({
        by: ['stage'],
        where: { stage: { in: OPEN_STAGES } },
        _count: { stage: true },
        _sum: { amount: true },
        orderBy: { stage: 'asc' },
      }),
    ]);

    return {
      totalOpenValue: aggregate._sum.amount ? Number(aggregate._sum.amount) : 0,
      openCount: aggregate._count._all,
      byStage: grouped.map((entry) => {
        const stageCount = entry._count as { stage?: number } | undefined;

        return {
          stage: entry.stage,
          count: stageCount?.stage ?? 0,
          value: entry._sum?.amount ? Number(entry._sum.amount) : 0,
        };
      }),
    };
  }
}
