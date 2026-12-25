#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/c3fe0df6fbfa178f96804117eeb9eb6a70fb231f7bb7cdb86bc96df0d1e2ed8d/contract';
import endContract from '../../snapshots/c3fe0df6fbfa178f96804117eeb9eb6a70fb231f7bb7cdb86bc96df0d1e2ed8d/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/215bcee0dccfaf1bc4b91c86a41e2db0fb4411f99a9559084f6ed0a3f4fa0340/contract';
import startContract from '../../snapshots/215bcee0dccfaf1bc4b91c86a41e2db0fb4411f99a9559084f6ed0a3f4fa0340/contract.json' with { type: 'json' };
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
