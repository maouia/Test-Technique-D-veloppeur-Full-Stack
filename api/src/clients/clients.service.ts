import { Injectable } from '@nestjs/common';
import { ClientType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ClientsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const clients = await this.prisma.client.findMany({
      orderBy: { createdAt: 'desc' },
    });

    return clients.map((client) => ({
      id: client.id,
      type: client.type,
      label:
        client.type === ClientType.COMPANY
          ? client.companyName
          : [client.firstName, client.lastName].filter(Boolean).join(' '),
      email: client.email,
    }));
  }
}
