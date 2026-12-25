#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/ac11d799f8fe18cda06afa00e47bf93bdd1e4a1f229e98d3b86ea1d2572c0019/contract';
import endContract from '../../snapshots/ac11d799f8fe18cda06afa00e47bf93bdd1e4a1f229e98d3b86ea1d2572c0019/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/c7555bcb2e9f9303fb1b04ee4fafa88eca1ec3d7fa429118b00b207e71600a9f/contract';
import startContract from '../../snapshots/c7555bcb2e9f9303fb1b04ee4fafa88eca1ec3d7fa429118b00b207e71600a9f/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addUnique({
        schema: 'public',
        table: 'products',
        constraint: 'products_url_key',
        columns: ['url'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
