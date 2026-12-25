#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/640b5d7d3106d6f57f52994911cdfeebb099f6ada306b291fdc13ef3cb7d0f51/contract';
import startContract from '../../snapshots/640b5d7d3106d6f57f52994911cdfeebb099f6ada306b291fdc13ef3cb7d0f51/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/af9833e7cc6a71b415a873bb1f77a1cd55eeb76efc369d198fe89285a5def077/contract';
import endContract from '../../snapshots/af9833e7cc6a71b415a873bb1f77a1cd55eeb76efc369d198fe89285a5def077/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'products',
        column: 'description',
        type: 'character varying(300)',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
