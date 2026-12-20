#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/24464cb0bd7bfda45967d18a575bad69ab43b37123b1692509c35b62d22d276c/contract';
import startContract from '../../snapshots/24464cb0bd7bfda45967d18a575bad69ab43b37123b1692509c35b62d22d276c/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/83e40a67bccf771157f70aeaa27c064906b0ed8f449978ebd410194a48e25b96/contract';
import endContract from '../../snapshots/83e40a67bccf771157f70aeaa27c064906b0ed8f449978ebd410194a48e25b96/contract.json' with { type: 'json' };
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
