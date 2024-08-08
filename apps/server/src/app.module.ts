import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from '@yadli/prisma';
import { AuthModule } from './modules/auth/auth.module';
import { VehicleModule } from './modules/vehicle/vehicle.module';
import { UsersModule } from './modules/users/users.module';
import { FuelModule } from './modules/fuel/fuel.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env'],
      isGlobal: true,
    }),
    PrismaModule,
    AuthModule,
    VehicleModule,
    UsersModule,
    FuelModule,
  ],
})
export class AppModule {}
