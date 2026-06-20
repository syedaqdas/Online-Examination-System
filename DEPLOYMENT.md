# Deployment Guide

This repository is prepared for:

- Frontend: Vercel
- Backend: Render
- Database: Railway MySQL

Deploy the database first, then the backend, and finally the frontend.

## 1. Railway MySQL

1. Create a Railway project.
2. Add a MySQL service.
3. Open the MySQL service and copy its public connection URL.
4. Connect with the Railway CLI, MySQL Workbench, or another MySQL client.
5. Import `database/schema.sql`.
6. Keep the Railway connection URL for Render.

The URL normally follows this format:

```text
mysql://USER:PASSWORD@HOST:PORT/DATABASE
```

## 2. Render Backend

### Blueprint Deployment

1. Create a new Render Blueprint.
2. Select this GitHub repository.
3. Render will read `render.yaml`.
4. Configure:

```text
DATABASE_URL=<Railway MySQL connection URL>
CLIENT_URL=https://YOUR_VERCEL_PROJECT.vercel.app
```

Render generates `JWT_SECRET` automatically from the blueprint.

### Manual Deployment

```text
Root Directory: backend
Runtime: Node
Build Command: npm install
Start Command: npm start
Health Check Path: /api/health
```

Required environment variables:

```text
NODE_ENV=production
DATABASE_URL=<Railway MySQL connection URL>
JWT_SECRET=<long random secret>
CLIENT_URL=https://YOUR_VERCEL_PROJECT.vercel.app
```

Run the seed script against the production database:

```bash
npm run seed
```

Default seeded accounts:

```text
Admin: admin@example.com / Admin@123
Student: student@example.com / Student@123
```

Change the passwords before using the application with real users.

## 3. Vercel Frontend

1. Import this GitHub repository into Vercel.
2. Set the root directory to `frontend`.
3. Vercel should detect Vite automatically.
4. Add:

```text
VITE_API_URL=https://YOUR_RENDER_SERVICE.onrender.com/api
```

5. Deploy.
6. Copy the final Vercel domain.
7. Update `CLIENT_URL` in Render to the exact Vercel domain and redeploy.

The included `frontend/vercel.json` routes React Router URLs back to `index.html`.

## Production Checklist

- Railway schema imported
- Backend seed script completed
- Render health endpoint responds at `/api/health`
- `CLIENT_URL` matches the Vercel URL
- `VITE_API_URL` ends with `/api`
- JWT secret is long and private
- Demo passwords are changed before real use
