#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/78668f61feb7fc2382b98fff96902fbaef7adb09fe7c4aa9f71df89c60a29eaf/contract';
import endContract from '../../snapshots/78668f61feb7fc2382b98fff96902fbaef7adb09fe7c4aa9f71df89c60a29eaf/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/c45d546ac443961d0774f34a2d53e28f2316819e288f2df176e9df51cb314c7b/contract';
import startContract from '../../snapshots/c45d546ac443961d0774f34a2d53e28f2316819e288f2df176e9df51cb314c7b/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'brands',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'character varying(30)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 30 } },
          }),
          col('url', 'character varying(200)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 200 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'products',
        columns: [
          col('brand_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'character varying(200)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 200 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'products',
        index: 'products_brand_id_idx_59ec1fe6',
        columns: ['brand_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'products',
        foreignKey: {
          name: 'products_brand_id_fkey',
          columns: ['brand_id'],
          references: { schema: 'public', table: 'brands', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
