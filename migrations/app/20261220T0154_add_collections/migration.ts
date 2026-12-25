#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/c1cddfc1b79a5a1d5bb2085e5620f9d099422e1ebd61cfa8c8053f26f0d58ba7/contract';
import startContract from '../../snapshots/c1cddfc1b79a5a1d5bb2085e5620f9d099422e1ebd61cfa8c8053f26f0d58ba7/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/dafd0cf7c65b5925d61c8786afdaacdf3a825e0cd824f4933932333c683c3bf6/contract';
import endContract from '../../snapshots/dafd0cf7c65b5925d61c8786afdaacdf3a825e0cd824f4933932333c683c3bf6/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'collections',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'character varying(200)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 200 } },
          }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.createTable({
        schema: 'public',
        table: 'collections_products',
        columns: [
          col('collection_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('product_id', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['product_id', 'collection_id'])],
      }),
      this.createIndex({
        schema: 'public',
        table: 'collections_products',
        index: 'collections_products_collection_id_idx_2151ded8',
        columns: ['collection_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'collections_products',
        index: 'collections_products_product_id_idx_22a2b7d2',
        columns: ['product_id'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'collections_products',
        foreignKey: {
          name: 'collections_products_product_id_fkey',
          columns: ['product_id'],
          references: { schema: 'public', table: 'products', columns: ['id'] },
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'collections_products',
        foreignKey: {
          name: 'collections_products_collection_id_fkey',
          columns: ['collection_id'],
          references: { schema: 'public', table: 'collections', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
