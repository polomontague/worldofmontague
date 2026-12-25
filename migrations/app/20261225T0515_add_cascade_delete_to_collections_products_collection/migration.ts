#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/1135421e78c3700c447525055a646585baf74561fa65df13519881664d9d8cd9/contract';
import startContract from '../../snapshots/1135421e78c3700c447525055a646585baf74561fa65df13519881664d9d8cd9/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/443ecd20ab02ffe3b0b41317cfbde1b94a529855d7b8a36022b19c009327afa7/contract';
import endContract from '../../snapshots/443ecd20ab02ffe3b0b41317cfbde1b94a529855d7b8a36022b19c009327afa7/contract.json' with { type: 'json' };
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
