import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

export function applyPrismaMiddleware(prisma: PrismaClient) {
  prisma.$use(async (params, next) => {
    // Hash password before creating or updating user
    if (params.model === 'User' && (params.action === 'create' || params.action === 'update')) {
      if (params.args.data?.password) {
        params.args.data.password = await bcrypt.hash(params.args.data.password, 12);
      }
    }
    
    return next(params);
  });
}
