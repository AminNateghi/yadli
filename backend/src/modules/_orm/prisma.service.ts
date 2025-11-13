import { Injectable } from '@nestjs/common';
import { PrismaClient } from './../../modules/_orm/db/client';

@Injectable()
export class PrismaService extends PrismaClient {}
