---
name: database-help
description: Design, query and fix databases - SQLite, PostgreSQL, MySQL, MongoDB, Firebase - including tables, SQL queries, slow queries, migrations and backups. Use when the user needs to store data, write SQL, design tables, or has a database error or slow query.
---

# Database help

## Choosing

- Small app, one computer, a script or a bot: **SQLite** (built into
  Python: `import sqlite3`; one file, no server).
- Web app with many users: **PostgreSQL**.
- Just a few settings or a list: a JSON file is fine.

## Designing tables

- One table per kind of thing (users, orders, products).
- Every table has an `id` primary key.
- Link tables with foreign keys (`orders.user_id -> users.id`).
- Don't store lists in one text column; use another table.
- Use the right types (INTEGER, REAL/NUMERIC for money, TEXT, timestamps
  in UTC).
- Add `NOT NULL`, `UNIQUE` where they are true.

## Writing queries

- Always **parameterised**: `cur.execute("SELECT * FROM users WHERE email =
  ?", (email,))`. Never build SQL with f-strings (SQL injection).
- Select only needed columns; use `LIMIT` when exploring.
- Explain each query in one line for the user.

## Slow queries

1. Run `EXPLAIN` / `EXPLAIN QUERY PLAN`.
2. Add an index on columns used in `WHERE`, `JOIN`, `ORDER BY`.
3. Avoid running one query per item in a loop (the "N+1" problem); use one
   query with `JOIN` or `IN`.

## Safety

- **Back up before** changing tables or deleting data (copy the SQLite file,
  `pg_dump`).
- Test `UPDATE`/`DELETE` as a `SELECT` with the same `WHERE` first.
- Change structure with migration scripts (Alembic, Prisma, Django
  migrations), not by hand on the live database.
