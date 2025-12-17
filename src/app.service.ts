import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class AppService {
  constructor(private readonly dataSource: DataSource) {}

  async getStatus() {
    try {
      // Verifica conexão com o banco
      await this.dataSource.query('SELECT 1');
      return {
        status: 'ok',
        db: 'up',
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        status: 'degraded',
        db: 'down',
        error: error instanceof Error ? error.message : 'unknown',
        timestamp: new Date().toISOString(),
      };
    }
  }

  getHello(): string {
    return 'Hello World!';
  }
}
