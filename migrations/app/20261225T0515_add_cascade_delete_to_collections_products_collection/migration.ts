#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/4829ac1330889a29ec3d08de2882a61f7bbd1abe6491afc68bca9014a9208eef/contract';
import startContract from '../../snapshots/4829ac1330889a29ec3d08de2882a61f7bbd1abe6491afc68bca9014a9208eef/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/510742763c5761b9edaaf71e39ace7acb3b6f846cb75df59c0ad3835d2712ba8/contract';
import endContract from '../../snapshots/510742763c5761b9edaaf71e39ace7acb3b6f846cb75df59c0ad3835d2712ba8/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'collections_products',
        constraint: 'collections_products_collection_id_fkey',
        kind: 'foreignKey',
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'collections_products',
        foreignKey: {
          name: 'collections_products_collection_id_fkey',
          columns: ['collection_id'],
          references: { schema: 'public', table: 'collections', columns: ['id'] },
          onDelete: 'cascade',
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
