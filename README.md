# Mixx TZ Registration App

A web application for Mixx TZ user registration with admin dashboard.

## Features
- User registration form
- Admin dashboard to view all submissions
- Data persistence with JSON file storage

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm start
   ```

3. Access the applications:
   - **User Page**: http://localhost:3000
   - **Admin Panel**: http://localhost:3000/admin

## Default Admin Credentials
- Password: `admin123`

## API Endpoints

- `POST /api/register` - Submit registration
- `GET /api/entries` - Get all entries (admin only)
