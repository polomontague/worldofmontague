#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/9d0bd46b654047a5d62cc43aab8769e74f52908e15c0c4e6a4a1a0ee25a41f10/contract';
import startContract from '../../snapshots/9d0bd46b654047a5d62cc43aab8769e74f52908e15c0c4e6a4a1a0ee25a41f10/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/e7c6a8aa89a1dd676e758d33cc255688f1df2736c75434126d8e220542b88489/contract';
import endContract from '../../snapshots/e7c6a8aa89a1dd676e758d33cc255688f1df2736c75434126d8e220542b88489/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropIndex({
        schema: 'public',
        table: 'collections',
        index: 'collections_search_139e2a64',
      }),
      this.dropIndex({ schema: 'public', table: 'products', index: 'products_search_139e2a64' }),
      this.createIndex({
        schema: 'public',
        table: 'collections',
        index: 'collections_search_c940d495',
        expression: sql`(setweight(to_tsvector('english', coalesce("name", '')), 'A') || setweight(to_tsvector('english', coalesce("description", '')), 'B'))`,
        extras: { type: 'gin' },
      }),
      this.createIndex({
        schema: 'public',
        table: 'collections_products',
        index: 'collections_products_search_e7ba5661',
        expression: sql`to_tsvector('english', "description")`,
        extras: { type: 'gin' },
      }),
      this.createIndex({
        schema: 'public',
        table: 'products',
        index: 'products_search_c940d495',
        expression: sql`(setweight(to_tsvector('english', coalesce("name", '')), 'A') || setweight(to_tsvector('english', coalesce("description", '')), 'B'))`,
        extras: { type: 'gin' },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
