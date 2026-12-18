#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/24464cb0bd7bfda45967d18a575bad69ab43b37123b1692509c35b62d22d276c/contract';
import endContract from '../../snapshots/24464cb0bd7bfda45967d18a575bad69ab43b37123b1692509c35b62d22d276c/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/d3386e8eed6f632b92576716ab750000d4e724c4dfa4b3eac629498028d6581d/contract';
import startContract from '../../snapshots/d3386e8eed6f632b92576716ab750000d4e724c4dfa4b3eac629498028d6581d/contract.json' with { type: 'json' };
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
