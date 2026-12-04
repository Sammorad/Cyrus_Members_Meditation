# Cyrus Members Meditation

Cyrus Members Meditation is a small community web app for sharing daily Bible passages and personal reflections. Visitors can read the shared inspirations, while members can create an account, sign in, and add an entry.

## Features

- Member registration and login
- Password hashing with `bcryptjs`
- Session-based authentication with Passport
- Shared inspiration entries with a Bible book, chapter, verse, date, and reflection
- PostgreSQL storage
- Server-rendered pages using EJS
- Tailwind CSS styling

## Built with

- Node.js and Express
- PostgreSQL (`pg`)
- EJS
- Passport and `express-session`
- Tailwind CSS 4

## Getting started

### Prerequisites

- Node.js and npm
- A running PostgreSQL server and an empty database for the app

### Install dependencies

```sh
npm install
```

### Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL=postgresql://<user>:<password>@localhost:5432/<database_name>
SESSION_SECRET=<a-long-random-secret>
PORT=3000
```

Replace the placeholders with your PostgreSQL credentials and a private, randomly generated session secret. `PORT` is optional; the app defaults to `3000`.

### Start the app

```sh
node app.js
```

Open [http://localhost:3000](http://localhost:3000), or use the port configured in `PORT`. On startup, the app creates the `users` and `messages` tables if they do not already exist. The PostgreSQL database itself must already exist.

## Styling

The compiled stylesheet is served from `public/css/styles.css`. To rebuild it after changing Tailwind input or templates, run:

```sh
npm run css:build
```

For continuous rebuilding during development, run this in a separate terminal:

```sh
npm run css
```

## Project structure

```text
.
├── app.js                  # Express app, authentication, and database setup
├── controller/
│   └── control.js           # Page and form handlers
├── db/
│   ├── pool.js              # PostgreSQL connection pool
│   └── queries.js           # Database queries
├── public/css/styles.css    # Compiled stylesheet
├── routes/router.js         # Application routes
├── src/input.css            # Tailwind CSS input
└── views/                   # EJS page templates
```

## Development notes

- Keep `.env` private; it is excluded from version control.
- The database tables are initialized by `app.js`; `db/populatedb.js` is an additional table-creation script, not a data seeder.
- `npm test` is not configured yet and currently exits with an error.
