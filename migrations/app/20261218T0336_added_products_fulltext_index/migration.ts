#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/694113a94ee7a7e2ce327c73d2b9e1663da6e82b34e267bd1186b7bed5c16c75/contract';
import endContract from '../../snapshots/694113a94ee7a7e2ce327c73d2b9e1663da6e82b34e267bd1186b7bed5c16c75/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/e7582aa480b2230eab9dceb6b12aa710e2cdf177305e22a923def4f3ddd9b2fb/contract';
import startContract from '../../snapshots/e7582aa480b2230eab9dceb6b12aa710e2cdf177305e22a923def4f3ddd9b2fb/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createIndex({
        schema: 'public',
        table: 'products',
        index: 'products_search_139e2a64',
        expression: sql`to_tsvector('english', "name")`,
        extras: { type: 'gin' },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
