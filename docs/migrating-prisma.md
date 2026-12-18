# Migrating Prisma

Commands to run:

`npx prisma contract emit` - Regenerate contract.json and contract.d.ts<br />

`npx prisma migration plan --name <what_changed>` - Write the migration files<br />

`npx prisma db migrate --advance-ref db` - Apply migration and move the `db` ref, so the next plan starts from the current schema