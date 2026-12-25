#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/4829ac1330889a29ec3d08de2882a61f7bbd1abe6491afc68bca9014a9208eef/contract';
import endContract from '../../snapshots/4829ac1330889a29ec3d08de2882a61f7bbd1abe6491afc68bca9014a9208eef/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/19b21059696c68222313709151497482c05442a287d69d90cdb9824b275aa8b1/contract';
import startContract from '../../snapshots/19b21059696c68222313709151497482c05442a287d69d90cdb9824b275aa8b1/contract.json' with { type: 'json' };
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
