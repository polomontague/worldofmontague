# Migrating Prisma

Commands to run:

`npx prisma contract emit` - Regenerate contract.json and contract.d.ts<br />

`npx prisma migration plan --name <what_changed>` - Write the migration files<br />

`npx prisma db migrate` - Apply migration