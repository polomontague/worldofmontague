#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/77beb79d6c56dd8c719874d98b9f45b66898b53ba7cec8ab7c27a13a35dfe89e/contract';
import endContract from '../../snapshots/77beb79d6c56dd8c719874d98b9f45b66898b53ba7cec8ab7c27a13a35dfe89e/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/ebfa5dc9013befa969a47a19572b36eff44b6ab8841e6c7d4a31b1541fac60ab/contract';
import startContract from '../../snapshots/ebfa5dc9013befa969a47a19572b36eff44b6ab8841e6c7d4a31b1541fac60ab/contract.json' with { type: 'json' };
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
