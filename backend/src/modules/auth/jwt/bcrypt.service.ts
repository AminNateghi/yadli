import { Injectable } from '@nestjs/common';
import { hash, verify } from 'argon2';
import { HashingService } from './hashing.service';

@Injectable()
export class BcryptService implements HashingService {
  async hash(data: string | Buffer): Promise<string> {
    return await hash(data.toString());
  }

  async compare(data: string | Buffer, encrypted: string): Promise<boolean> {
    return await verify(encrypted, data.toString());
  }
}
