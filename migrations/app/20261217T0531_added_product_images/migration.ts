#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/6493b34d30ecd44ce3d0ddbda07dd0b3458e24a6e80cc18964c549678a574267/contract';
import endContract from '../../snapshots/6493b34d30ecd44ce3d0ddbda07dd0b3458e24a6e80cc18964c549678a574267/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/2dbc3d8f4904ae43f39caefcc4c2e277569ec1bfbf0eff047a4990813bbaf0c9/contract';
import startContract from '../../snapshots/2dbc3d8f4904ae43f39caefcc4c2e277569ec1bfbf0eff047a4990813bbaf0c9/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'ProductImages',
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
        table: 'ProductImages',
        index: 'ProductImages_product_id_idx_22a2b7d2',
        columns: ['product_id'],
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
        table: 'products',
        index: 'products_brand_id_idx_59ec1fe6',
        columns: ['brand_id'],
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
        table: 'ProductImages',
        foreignKey: {
          name: 'ProductImages_product_id_fkey',
          columns: ['product_id'],
          references: { schema: 'public', table: 'products', columns: ['id'] },
        },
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
