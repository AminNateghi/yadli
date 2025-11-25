# Yad.li

## Build shared library

shared library:

```sh
pnpm nx run @yadli/shared:typecheck
```

frontend:

```sh
pnpm nx run @yadli/frontend:serve
```

backend:

```sh
pnpm nx run @yadli/backend:serve --no-tui
```


prisma generate:
```sh
pnpm prisma generate --schema=./backend/prisma/schema.prisma
```

```sh
pnpm prisma migrate dev --schema=./backend/prisma/schema.prisma --config=./backend/prisma/prisma.config.ts
```

```sh
npx prisma migrate dev --schema=./backend/prisma/schema.prisma
```

icons:
https://www.svgrepo.com/collection/solar-bold-duotone-icons/
