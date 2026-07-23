---
description: TypeScript guidelines covering core standards
globs: "**/*.ts, **/*.tsx"
---

## Code Style & Structure

- Write concise, technical TypeScript code.
- Use functional and declarative patterns; avoid classes.
- Prefer iteration and modularization over duplication.
- Use descriptive variable names with auxiliary verbs (e.g., `isLoading`, `hasError`).
- Structure files: exported component → subcomponents → helpers → static content → types.

## Naming Conventions

### Files & Directories
- Lowercase with dashes for directories and files (e.g., `components/auth-wizard/auth-wizard.tsx`).
- Component files match the component name (e.g., `UserCard.tsx` exports `UserCard`).
- Utility/helper files use lowercase with dashes (e.g., `format-date.ts`).
- Test files mirror the source file name with `.test.ts(x)` suffix (e.g., `auth-wizard.test.tsx`).

### Variables & Functions
- `camelCase` for variables, functions, and method names.
- `SCREAMING_SNAKE_CASE` for module-level constants and environment variables.
- Boolean variables should use positive auxiliary verb prefixes: `isLoading`, `hasError`, `canSubmit`, `shouldRefetch`.
- Event handler functions prefixed with `handle`: `handleSubmit`, `handleChange`.
- Async functions suffixed with context, not `Async`: prefer `fetchUser` over `fetchUserAsync`.
- Use full words; allow standard abbreviations (e.g. `err`, `req`, `res`, `props`, `ref`).

### Types & Interfaces
- `PascalCase` for interfaces, types, and enums.
- Prefix interfaces for React component props with the component name: `UserCardProps`, `ModalProps`.
- Avoid `I` prefix for interfaces (e.g., use `User`, not `IUser`).
- Suffix context types with `Context` (e.g., `AuthContext`); reducers with `Action` (e.g., `AuthAction`).

### Components & Hooks
- `PascalCase` for all React components.
- Custom hooks prefixed with `use`: `useAuth`, `useDebounce`, `useFormState`.
- Favor named exports for components; avoid default exports except for screen/page components.

### Generics
- Use descriptive single-letter or short names: `T` for general, `TData`, `TError`, `TKey` when context helps clarity.
- Avoid meaningless names like `T1`, `T2`.

## TypeScript Usage

- Use English for code and documentation.
- Declare types for variables, function parameters, and return values.
- Use TypeScript for all code; prefer `interface` over `type`, especially when extending.
- Avoid enums; use const maps instead.
- Enable strict mode (`"strict": true` in `tsconfig.json`).
- Avoid `any` and `unknown` unless necessary; create precise types where needed.
- Avoid type assertions (`as`, `!`) when possible.
- Use type guards for `undefined`/`null`.
- Use utility types (`Partial`, `Pick`, `Omit`) for reuse.
- Use `readonly` for immutable data; use `as const` for literal types.
- Prefer composite types over primitives where it clarifies meaning.
- Prefer immutability; avoid mutating inputs and shared state.
- Use JSDoc for public APIs.
- Prefer one export per file.

## Syntax & Formatting

- Use the `function` keyword for pure functions.
- Omit unnecessary curly braces in conditionals; use concise syntax for simple statements.
- Use declarative TSX.
- Use Prettier for consistent formatting.

---

## Security

- Sanitize user inputs to prevent XSS.
- Enforce HTTPS for all API communication.