#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/c3fe0df6fbfa178f96804117eeb9eb6a70fb231f7bb7cdb86bc96df0d1e2ed8d/contract';
import startContract from '../../snapshots/c3fe0df6fbfa178f96804117eeb9eb6a70fb231f7bb7cdb86bc96df0d1e2ed8d/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/bec5c003661b88f6deeef8f6d66e6581c01ffb3a9e47d60b3e6059b6945d3b46/contract';
import endContract from '../../snapshots/bec5c003661b88f6deeef8f6d66e6581c01ffb3a9e47d60b3e6059b6945d3b46/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.renameIndex({
        schema: 'public',
        table: 'brands',
        from: 'search_139e2a64',
        to: 'brands_search_139e2a64',
      }),
      this.renameIndex({
        schema: 'public',
        table: 'users',
        from: 'search_7be3c2cb',
        to: 'users_search_7be3c2cb',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
