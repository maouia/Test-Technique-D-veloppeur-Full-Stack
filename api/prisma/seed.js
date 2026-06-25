const { PrismaClient, ClientType, OpportunityStage, Prisma } = require('@prisma/client');
const { PrismaPg } = require('@prisma/adapter-pg');

const adapter = new PrismaPg(process.env.DATABASE_URL);
const prisma = new PrismaClient({ adapter });

async function main() {
  const existingClients = await prisma.client.count();

  if (existingClients > 0) {
    return;
  }

  const company = await prisma.client.create({
    data: {
      type: ClientType.COMPANY,
      email: 'sales@acme.test',
      phone: '+33100000001',
      companyName: 'Acme Industries',
      companyRegistrationNumber: 'ACME-001',
      contactPersonName: 'Lina Martin',
    },
  });

  const individual = await prisma.client.create({
    data: {
      type: ClientType.INDIVIDUAL,
      email: 'alex.dupont@test.dev',
      phone: '+33100000002',
      firstName: 'Alex',
      lastName: 'Dupont',
    },
  });

  const twentyDaysAgo = new Date();
  twentyDaysAgo.setDate(twentyDaysAgo.getDate() - 20);

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);

  await prisma.opportunity.createMany({
    data: [
      {
        clientId: company.id,
        title: 'Annual software renewal',
        amount: new Prisma.Decimal(15000),
        expectedCloseDate: nextWeek,
        stage: OpportunityStage.PROPOSAL,
        lastStageChangeAt: new Date(),
      },
      {
        clientId: company.id,
        title: 'Late enterprise expansion',
        amount: new Prisma.Decimal(32000),
        expectedCloseDate: yesterday,
        stage: OpportunityStage.NEGOTIATION,
        lastStageChangeAt: new Date(),
      },
      {
        clientId: individual.id,
        title: 'Stagnant consulting package',
        amount: new Prisma.Decimal(4800),
        expectedCloseDate: nextWeek,
        stage: OpportunityStage.QUALIFIED,
        lastStageChangeAt: twentyDaysAgo,
      },
    ],
  });
}

main()
  .catch(async (error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
