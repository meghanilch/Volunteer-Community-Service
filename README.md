# Volunteer Community Service

This repository contains both the frontend (React) and backend (Node.js/Express) for the Volunteer Community Service project.

## Requirements

- Node.js 18+
- npm 9+
- MongoDB running locally or a MongoDB connection URI

## Project Structure

- `backend/` - Express API and MongoDB models
- root folder - React frontend

## Setup

### 1) Frontend

```bash
npm install
```

### 2) Backend

```bash
cd backend
npm install
```

Create a backend environment file:

```bash
copy .env.example .env
```

Then update values in `.env` (`MONGO_URI`, `PORT`, `EMAIL_USER`, `EMAIL_PASS`).

## Run

### Backend (port 5000)

```bash
cd backend
npm start
```

### Frontend (port 3000)

```bash
npm start
```

Frontend is configured to call backend at `http://localhost:5000` via the proxy in `package.json`.
