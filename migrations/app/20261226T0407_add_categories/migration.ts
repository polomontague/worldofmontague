#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/16e5fa9dcfe29c3304ef754ae7e9b8a625563a42401180e1c6a5a6b0e68a418d/contract';
import endContract from '../../snapshots/16e5fa9dcfe29c3304ef754ae7e9b8a625563a42401180e1c6a5a6b0e68a418d/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/b591499c6303d0b62df90857580ab715642463b463d90a9e83cc9de96d281e41/contract';
import startContract from '../../snapshots/b591499c6303d0b62df90857580ab715642463b463d90a9e83cc9de96d281e41/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'categories',
        columns: [
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('name', 'character varying(30)', {
            notNull: true,
            codecRef: { codecId: 'sql/varchar@1', typeParams: { length: 30 } },
          }),
          col('parent_id', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'categories',
        constraint: 'categories_name_key',
        columns: ['name'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'categories',
        index: 'categories_parent_id_idx_ab33b399',
        columns: ['parent_id'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'categories',
        index: 'categories_search_139e2a64',
        expression: sql`to_tsvector('english', "name")`,
        extras: { type: 'gin' },
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'categories',
        foreignKey: {
          name: 'categories_parent_id_fkey',
          columns: ['parent_id'],
          references: { schema: 'public', table: 'categories', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
