# Yadli

`This project is no longer being updated.`

Web-based vehicle management application featuring user registration, unlimited vehicle registration, logging of services and refueling, expense tracking, and multilingual support. Includes an administration panel for the system administrator.

![GitHub commit activity](https://img.shields.io/github/commit-activity/t/AminNateghi/yadli)
[![Architecture diagram](https://img.shields.io/badge/Architecture-Diagram-bf81fd)](https://gitdiagram.com/aminnateghi/yadli?utm_source=readme&utm_medium=badge)
![NestJS](https://img.shields.io/badge/-NestJS-E65747?style=flat&logo=nestjs&logoColor=white)&nbsp;
![ReactJS](https://img.shields.io/badge/-React-90DCCA?style=flat&logo=react&logoColor=black)&nbsp;
![TypeScript](https://img.shields.io/badge/-TypeScript-2f74c0?style=flat&logo=typescript&logoColor=white)&nbsp;
![Postgres](https://img.shields.io/badge/-Postgres-3446eb?style=flat&logo=postgresql&logoColor=white)&nbsp;
![PrismaJS](https://img.shields.io/badge/-Prisma-194506?style=flat&logo=prisma&logoColor=white)&nbsp;
![NXJS](https://img.shields.io/badge/-NX-F5C46B?style=flat&logo=nx&logoColor=black)&nbsp;
![AntDesign](https://img.shields.io/badge/-AntDesign-FF7171?style=flat&logo=antdesign&logoColor=white)&nbsp;

## Requirements on Local

- Node.js 20.19+ or 22.12+ (Node LTS) + `pnpm` or `npm`
- Postgres database

## Quick start

Installing packages

```sh
pnpm install
```

Run all projects:

```sh
pnpm nx run-many -t serve -p panel frontend backend
```

## Executed separately

shared library:

```sh
pnpm nx run @yadli/shared:typecheck
```

frontend:

```sh
pnpm nx run @yadli/frontend:serve
pnpm nx run @yadli/panel:serve
```

backend:

```sh
pnpm nx run @yadli/backend:serve --no-tui
```

## Database migration

prisma generate:

```sh
pnpm prisma generate --schema=./backend/prisma/schema.prisma
```

prisma v7

```sh
pnpm prisma migrate dev --schema=./backend/prisma/schema.prisma --config=./backend/prisma/prisma.config.ts
```

prisma v6

```sh
pnpm prisma migrate dev --schema=./backend/prisma/schema.prisma
```

## Icons used

icons: https://www.svgrepo.com/collection/solar-line-duotone-icons/
