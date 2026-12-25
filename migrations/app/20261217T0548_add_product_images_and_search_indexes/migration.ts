#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/44d6fc5d618e33d4ca3c5fda5b0fba5531a6005d1bccf82573025c4fadf0be86/contract';
import startContract from '../../snapshots/44d6fc5d618e33d4ca3c5fda5b0fba5531a6005d1bccf82573025c4fadf0be86/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/215bcee0dccfaf1bc4b91c86a41e2db0fb4411f99a9559084f6ed0a3f4fa0340/contract';
import endContract from '../../snapshots/215bcee0dccfaf1bc4b91c86a41e2db0fb4411f99a9559084f6ed0a3f4fa0340/contract.json' with { type: 'json' };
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
