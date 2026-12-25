#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/b591499c6303d0b62df90857580ab715642463b463d90a9e83cc9de96d281e41/contract';
import endContract from '../../snapshots/b591499c6303d0b62df90857580ab715642463b463d90a9e83cc9de96d281e41/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/bfbe3c99985e99646514486f0dea9214ec99531b21e9de73415efb37d1fd235c/contract';
import startContract from '../../snapshots/bfbe3c99985e99646514486f0dea9214ec99531b21e9de73415efb37d1fd235c/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'collections_products',
        column: 'description',
        type: 'character varying(300)',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
