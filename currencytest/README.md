# Currency Converter Mock Tests

This workspace contains:

- A Vite + React frontend in `currencytest/`
- An Express + TypeScript backend in `currencytest/server/`
- Backend route/controller/unit tests using Vitest and Supertest

## Project Structure

- `src/` — frontend app
- `server/index.ts` — Express app entrypoint
- `server/routes/currencyRoutes.ts` — API route definitions
- `server/controllers/currencyController.ts` — request validation and response logic
- `server/tests/` — backend tests
- `server/test.rest` — REST Client request example

## Requirements

- Node.js 18+
- npm

## Install

From the project root:

```bash
npm install
```

From the server folder:

```bash
cd server
npm install
```

## Run Frontend

From `currencytest/`:

```bash
npm run dev
```

## Run Backend

From `currencytest/server/`:

```bash
npm run dev
```

Server runs on `http://localhost:3000` by default.

## Run Tests (Backend)

From `currencytest/server/`:

```bash
npm test
```

Run one test file:

```bash
npm test -- tests/currencyRoutes.test.ts
```

## API

### POST `/api/convert/amount`

Request body:

```json
{
  "amount": 100,
  "from": "USD",
  "to": "EUR"
}
```

Success response (`200`):

```json
{
  "amount": 90
}
```

Validation notes:

- `from` and `to` are required
- Currency codes must be 3-letter uppercase (e.g., `USD`, `EUR`)
- `amount` must be a finite number greater than zero

## REST Client Example

Use [server/test.rest](server/test.rest) in VS Code REST Client.

Make sure backend server is running before sending request.
