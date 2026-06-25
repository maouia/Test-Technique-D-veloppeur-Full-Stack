import { OpportunityStage } from '@prisma/client';

const CLOSED_STAGES = new Set<OpportunityStage>([
  OpportunityStage.WON,
  OpportunityStage.LOST,
]);

const STAGNATION_DAYS = 14;

function startOfToday(): Date {
  const today = new Date();
  return new Date(today.getFullYear(), today.getMonth(), today.getDate());
}

export function isOpportunityOverdue(
  expectedCloseDate: Date,
  stage: OpportunityStage,
): boolean {
  if (CLOSED_STAGES.has(stage)) {
    return false;
  }

  return expectedCloseDate < startOfToday();
}

export function isOpportunityStagnant(
  lastStageChangeAt: Date,
  stage: OpportunityStage,
): boolean {
  if (CLOSED_STAGES.has(stage)) {
    return false;
  }

  const stagnationThreshold = new Date();
  stagnationThreshold.setDate(stagnationThreshold.getDate() - STAGNATION_DAYS);

  return lastStageChangeAt < stagnationThreshold;
}

export function getOpportunityProblemReasons(
  expectedCloseDate: Date,
  lastStageChangeAt: Date,
  stage: OpportunityStage,
): string[] {
  const reasons: string[] = [];

  if (isOpportunityOverdue(expectedCloseDate, stage)) {
    reasons.push('overdue');
  }

  if (isOpportunityStagnant(lastStageChangeAt, stage)) {
    reasons.push('stagnant');
  }

  return reasons;
}
