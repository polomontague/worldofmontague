#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/83e40a67bccf771157f70aeaa27c064906b0ed8f449978ebd410194a48e25b96/contract';
import startContract from '../../snapshots/83e40a67bccf771157f70aeaa27c064906b0ed8f449978ebd410194a48e25b96/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/ebfa5dc9013befa969a47a19572b36eff44b6ab8841e6c7d4a31b1541fac60ab/contract';
import endContract from '../../snapshots/ebfa5dc9013befa969a47a19572b36eff44b6ab8841e6c7d4a31b1541fac60ab/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createIndex({
        schema: 'public',
        table: 'collections',
        index: 'collections_search_139e2a64',
        expression: sql`to_tsvector('english', "name")`,
        extras: { type: 'gin' },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
