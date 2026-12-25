#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/dafd0cf7c65b5925d61c8786afdaacdf3a825e0cd824f4933932333c683c3bf6/contract';
import startContract from '../../snapshots/dafd0cf7c65b5925d61c8786afdaacdf3a825e0cd824f4933932333c683c3bf6/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/46bbe21b95dad41ed68fda861c7c53d2f6a50c2fe82e3fe632d2697f6d43a7c0/contract';
import endContract from '../../snapshots/46bbe21b95dad41ed68fda861c7c53d2f6a50c2fe82e3fe632d2697f6d43a7c0/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createIndex({
        schema: 'public',
        table: 'collections',
        index: 'collections_search_139e2a64',
        expression: sql`to_tsvector('english', "name")`,
        extras: { type: 'gin' },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
