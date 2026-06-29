import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { auth } from '@/lib/auth';
import { PrismaService } from '@/prisma/prisma.service';
import { UsersController } from './modules/users.controller';

@Module({
  imports: [AuthModule.forRoot({ auth })],
  controllers: [AppController, UsersController],
  providers: [AppService, PrismaService],
})
export class AppModule {}
