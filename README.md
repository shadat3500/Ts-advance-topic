# TypeScript for Backend (7 parts)

```bash
npm install
npm run check     # type errors
npm run part1     # ...part7
```

Lines under `// @ts-expect-error` are mistakes on purpose. Delete that comment in class to show the red line.

## 1. Generics, extends, keyof (`01-generics.ts`)

- A generic is an empty box. `extends` says what's allowed in the box.
- `keyof IUser` = `"name" | "email" | ...`
- Mistake: `extends` here is not class inheritance. It only means "must match this shape".
- Ask: why does `pick(user, ["passwrd"])` fail? Because `"passwrd"` is not in `keyof IUser`.

## 2. Utility and mapped types (`02-utility-mapped-types.ts`)

- Build types from `IUser` with `Omit`, `Partial`, `Pick` and `Record`. Don't copy fields.
- `IUser["role"]` gets the type of one property (indexed access).
- A mapped type is a for loop for types: `{ [K in keyof T]?: T[K] }` is `Partial<T>`.
- Mistake: copying fields into a DTO. When `IUser` changes, the DTO goes out of date.

## 3. Discriminated unions and never (`03-discriminated-unions.ts`)

- `status` is a label on a box. Check the label and you know what's inside.
- If every case is handled, the leftover is `never`.
- Live demo: add `| { status: 'refunded' }` to the union. `assertNever` turns red.
- Mistake: using optional fields instead, which means `!` and `?.` everywhere.

## 4. Type guards and satisfies (`04-type-guards-satisfies.ts`)

- `typeof`, `instanceof` and `in` narrow the type.
- `err is AppError` is a guard you can reuse.
- In `catch`, `err` is `unknown`, because anything can be thrown.
- `satisfies` checks the type but keeps the exact keys, so `services.uplod` is an error.
- Mistake: `as AppError` checks nothing at runtime. A guard really checks.

## 5. Zod (`05-zod.ts`, `05-post.schema.ts`, `05-validateRequest.ts`)

- TypeScript checks your code. Zod checks your users' data.
- `z.infer` creates the type from the schema.
- `parse()` throws on bad data. `safeParse()` returns `{ success, data | error }`.
- Mistake: `req.body as CreatePostDto` checks nothing.

## 6. Typing Express (`types/express.d.ts`, `06-express.ts`)

- Declaration merging adds `req.user` to every Request.
- Traps: the `.d.ts` must be in tsconfig's `include`, and it needs `export {}`.
- Generic order: `Request<Params, ResBody, ReqBody, Query>`
- Query values are always strings, so use `Number(req.query.page)`.

```bash
curl "http://localhost:5000/posts?page=2"
curl -X POST http://localhost:5000/posts -H "Content-Type: application/json" -d '{"title":123}'
```

## 7. Type-safe events (`07-typed-events.ts`)

- `K extends keyof EventMap`: the event name must exist.
- `EventMap[K]`: the payload must match that event.
- Limitation: this only protects the sender. The receiver should still check the payload with Zod.
