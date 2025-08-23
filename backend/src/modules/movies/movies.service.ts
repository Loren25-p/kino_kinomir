import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/database/prisma.service';

@Injectable()
export class MoviesService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.movie.findMany({
      include: {
        genres: {
          include: {
            genre: true,
          },
        },
        countries: {
          include: {
            country: true,
          },
        },
        actors: {
          include: {
            actor: true,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.movie.findUnique({
      where: { id },
      include: {
        genres: {
          include: {
            genre: true,
          },
        },
        countries: {
          include: {
            country: true,
          },
        },
        actors: {
          include: {
            actor: true,
          },
        },
      },
    });
  }
}
