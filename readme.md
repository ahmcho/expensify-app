# Expensify

Track your expenses. Each account has its own list of expenses with search, sorting and date filters.

## Stack

- **Client:** React 19, Redux Toolkit, React Router 7, Vite, Sass
- **API:** Express 5, Mongoose 9 (MongoDB), JWT sessions, bcrypt password hashes

## Running locally

Requires Node 22.12+ and a MongoDB instance.

    npm install
    JWT_SECRET=change-me MONGO_URL=mongodb://localhost:27017/expensify npm run dev   # client on :5173, proxies /api to :3000
    JWT_SECRET=change-me MONGO_URL=mongodb://localhost:27017/expensify npm start      # production: serves dist/ and the API on :3000

Run `npm run build` first when using `npm start`.

## Tests

    npm test

## API

| Method | Path | Auth | Purpose |
| --- | --- | --- | --- |
| POST | /api/auth/register | | Create an account, returns a token |
| POST | /api/auth/login | | Log in, returns a token |
| GET | /api/expenses | token | List your expenses |
| POST | /api/expenses | token | Create an expense |
| PUT | /api/expenses/:id | token | Update an expense |
| DELETE | /api/expenses/:id | token | Delete an expense |

Amounts are stored in cents. `createdAt` is milliseconds since the epoch.
