#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/19b21059696c68222313709151497482c05442a287d69d90cdb9824b275aa8b1/contract';
import endContract from '../../snapshots/19b21059696c68222313709151497482c05442a287d69d90cdb9824b275aa8b1/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/af9833e7cc6a71b415a873bb1f77a1cd55eeb76efc369d198fe89285a5def077/contract';
import startContract from '../../snapshots/af9833e7cc6a71b415a873bb1f77a1cd55eeb76efc369d198fe89285a5def077/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addUnique({
        schema: 'public',
        table: 'products',
        constraint: 'products_url_key',
        columns: ['url'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
