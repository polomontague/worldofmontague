#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/640b5d7d3106d6f57f52994911cdfeebb099f6ada306b291fdc13ef3cb7d0f51/contract';
import endContract from '../../snapshots/640b5d7d3106d6f57f52994911cdfeebb099f6ada306b291fdc13ef3cb7d0f51/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/46bbe21b95dad41ed68fda861c7c53d2f6a50c2fe82e3fe632d2697f6d43a7c0/contract';
import startContract from '../../snapshots/46bbe21b95dad41ed68fda861c7c53d2f6a50c2fe82e3fe632d2697f6d43a7c0/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.alterColumnType({
        schema: 'public',
        table: 'collections',
        column: 'name',
        type: 'character varying(100)',
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'collections',
        column: 'description',
        type: 'character varying(300)',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
