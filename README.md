# Yad.li

## Build shared library

Run all projects:

```sh
pnpm nx run-many -t serve -p panel frontend backend
```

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

icons: https://www.svgrepo.com/collection/solar-line-duotone-icons/
