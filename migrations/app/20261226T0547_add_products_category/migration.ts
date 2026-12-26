#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/16e5fa9dcfe29c3304ef754ae7e9b8a625563a42401180e1c6a5a6b0e68a418d/contract';
import startContract from '../../snapshots/16e5fa9dcfe29c3304ef754ae7e9b8a625563a42401180e1c6a5a6b0e68a418d/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/9d0bd46b654047a5d62cc43aab8769e74f52908e15c0c4e6a4a1a0ee25a41f10/contract';
import endContract from '../../snapshots/9d0bd46b654047a5d62cc43aab8769e74f52908e15c0c4e6a4a1a0ee25a41f10/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'products',
        column: 'category_id',
        type: 'int4',
        temporaryDefault: sql`21`,
      }),
      this.createIndex({
        schema: 'public',
        table: 'products',
        index: 'products_category_id_idx_da7213d4',
        columns: ['category_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'products',
        foreignKey: {
          name: 'products_category_id_fkey',
          columns: ['category_id'],
          references: { schema: 'public', table: 'categories', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
