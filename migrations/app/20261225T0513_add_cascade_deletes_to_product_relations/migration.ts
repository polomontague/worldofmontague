#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/1135421e78c3700c447525055a646585baf74561fa65df13519881664d9d8cd9/contract';
import endContract from '../../snapshots/1135421e78c3700c447525055a646585baf74561fa65df13519881664d9d8cd9/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/ac11d799f8fe18cda06afa00e47bf93bdd1e4a1f229e98d3b86ea1d2572c0019/contract';
import startContract from '../../snapshots/ac11d799f8fe18cda06afa00e47bf93bdd1e4a1f229e98d3b86ea1d2572c0019/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'collections_products',
        constraint: 'collections_products_product_id_fkey',
        kind: 'foreignKey',
      }),
      this.dropConstraint({
        schema: 'public',
        table: 'product_images',
        constraint: 'product_images_product_id_fkey',
        kind: 'foreignKey',
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'collections_products',
        foreignKey: {
          name: 'collections_products_product_id_fkey',
          columns: ['product_id'],
          references: { schema: 'public', table: 'products', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'product_images',
        foreignKey: {
          name: 'product_images_product_id_fkey',
          columns: ['product_id'],
          references: { schema: 'public', table: 'products', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
