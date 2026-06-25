import { Prisma } from '@prisma/client';
import { getOpportunityProblemReasons } from './opportunities.rules';

type OpportunityWithClient = Prisma.OpportunityGetPayload<{
  include: { client: true };
}>;

function toAmountNumber(value: Prisma.Decimal): number {
  return Number(value);
}

function mapClient(client: OpportunityWithClient['client']) {
  return {
    id: client.id,
    type: client.type,
    email: client.email,
    phone: client.phone,
    notes: client.notes,
    companyName: client.companyName,
    companyRegistrationNumber: client.companyRegistrationNumber,
    contactPersonName: client.contactPersonName,
    firstName: client.firstName,
    lastName: client.lastName,
    createdAt: client.createdAt,
    updatedAt: client.updatedAt,
  };
}

export function mapOpportunity(opportunity: OpportunityWithClient) {
  const problemReasons = getOpportunityProblemReasons(
    opportunity.expectedCloseDate,
    opportunity.lastStageChangeAt,
    opportunity.stage,
  );

  return {
    id: opportunity.id,
    title: opportunity.title,
    amount: toAmountNumber(opportunity.amount),
    expectedCloseDate: opportunity.expectedCloseDate,
    stage: opportunity.stage,
    lastStageChangeAt: opportunity.lastStageChangeAt,
    createdAt: opportunity.createdAt,
    updatedAt: opportunity.updatedAt,
    isProblematic: problemReasons.length > 0,
    problemReasons,
    client: mapClient(opportunity.client),
  };
}
