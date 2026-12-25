#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/c1cddfc1b79a5a1d5bb2085e5620f9d099422e1ebd61cfa8c8053f26f0d58ba7/contract';
import endContract from '../../snapshots/c1cddfc1b79a5a1d5bb2085e5620f9d099422e1ebd61cfa8c8053f26f0d58ba7/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/bec5c003661b88f6deeef8f6d66e6581c01ffb3a9e47d60b3e6059b6945d3b46/contract';
import startContract from '../../snapshots/bec5c003661b88f6deeef8f6d66e6581c01ffb3a9e47d60b3e6059b6945d3b46/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, lit, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumn({
        schema: 'public',
        table: 'users',
        column: col('role', 'text', {
          notNull: true,
          default: lit('user'),
          codecRef: { codecId: 'pg/text@1' },
        }),
      }),
      this.addCheckConstraint({
        schema: 'public',
        table: 'users',
        constraint: 'users_role_check_5b6d1a59',
        expression: sql`"role" IN ('user', 'admin')`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
