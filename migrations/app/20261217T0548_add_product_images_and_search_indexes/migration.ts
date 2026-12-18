#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/78668f61feb7fc2382b98fff96902fbaef7adb09fe7c4aa9f71df89c60a29eaf/contract';
import startContract from '../../snapshots/78668f61feb7fc2382b98fff96902fbaef7adb09fe7c4aa9f71df89c60a29eaf/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/e7582aa480b2230eab9dceb6b12aa710e2cdf177305e22a923def4f3ddd9b2fb/contract';
import endContract from '../../snapshots/e7582aa480b2230eab9dceb6b12aa710e2cdf177305e22a923def4f3ddd9b2fb/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'product_images',
        columns: [
          col('height', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('product_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('url', 'character varying(200)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 200 } },
          }),
          col('width', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'products',
        column: 'url',
        type: 'character varying(200)',
        temporaryDefault: sql`''`,
      }),
      this.createIndex({
        schema: 'public',
        table: 'brands',
        index: 'search_139e2a64',
        expression: sql`to_tsvector('english', "name")`,
        extras: { type: 'gin' },
      }),
      this.createIndex({
        schema: 'public',
        table: 'product_images',
        index: 'product_images_product_id_idx_22a2b7d2',
        columns: ['product_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'users',
        index: 'search_7be3c2cb',
        expression: sql`(setweight(to_tsvector('english', coalesce("first_name", '')), 'A') || setweight(to_tsvector('english', coalesce("last_name", '')), 'B'))`,
        extras: { type: 'gin' },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'product_images',
        foreignKey: {
          name: 'product_images_product_id_fkey',
          columns: ['product_id'],
          references: { schema: 'public', table: 'products', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
