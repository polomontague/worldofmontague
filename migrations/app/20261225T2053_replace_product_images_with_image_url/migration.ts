#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/510742763c5761b9edaaf71e39ace7acb3b6f846cb75df59c0ad3835d2712ba8/contract';
import startContract from '../../snapshots/510742763c5761b9edaaf71e39ace7acb3b6f846cb75df59c0ad3835d2712ba8/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/bfbe3c99985e99646514486f0dea9214ec99531b21e9de73415efb37d1fd235c/contract';
import endContract from '../../snapshots/bfbe3c99985e99646514486f0dea9214ec99531b21e9de73415efb37d1fd235c/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropTable({ schema: 'public', table: 'product_images' }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'products',
        column: 'image_url',
        type: 'character varying(200)',
        temporaryDefault: sql`''`,
      }),
      this.addUnique({
        schema: 'public',
        table: 'brands',
        constraint: 'brands_url_key',
        columns: ['url'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
