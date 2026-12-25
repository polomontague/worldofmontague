#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/77beb79d6c56dd8c719874d98b9f45b66898b53ba7cec8ab7c27a13a35dfe89e/contract';
import startContract from '../../snapshots/77beb79d6c56dd8c719874d98b9f45b66898b53ba7cec8ab7c27a13a35dfe89e/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/c7555bcb2e9f9303fb1b04ee4fafa88eca1ec3d7fa429118b00b207e71600a9f/contract';
import endContract from '../../snapshots/c7555bcb2e9f9303fb1b04ee4fafa88eca1ec3d7fa429118b00b207e71600a9f/contract.json' with { type: 'json' };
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
