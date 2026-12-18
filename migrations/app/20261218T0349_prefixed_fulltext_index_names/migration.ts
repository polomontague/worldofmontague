#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/694113a94ee7a7e2ce327c73d2b9e1663da6e82b34e267bd1186b7bed5c16c75/contract';
import startContract from '../../snapshots/694113a94ee7a7e2ce327c73d2b9e1663da6e82b34e267bd1186b7bed5c16c75/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/d3386e8eed6f632b92576716ab750000d4e724c4dfa4b3eac629498028d6581d/contract';
import endContract from '../../snapshots/d3386e8eed6f632b92576716ab750000d4e724c4dfa4b3eac629498028d6581d/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.renameIndex({
        schema: 'public',
        table: 'brands',
        from: 'search_139e2a64',
        to: 'brands_search_139e2a64',
      }),
      this.renameIndex({
        schema: 'public',
        table: 'users',
        from: 'search_7be3c2cb',
        to: 'users_search_7be3c2cb',
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
