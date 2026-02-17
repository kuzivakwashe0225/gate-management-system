# HIT Gate Management System

A Gate Management System for Harare Institute of Technology (HIT) to record visitor entry and exit and produce daily logs.

## Setup Instructions

1.  **Prerequisites**: Node.js installed.
2.  **Install Dependencies**:
    ```bash
    npm install
    ```
    *Note: If `sqlite3` fails to install, ensure you have Python and C++ build tools, or try `npm install sqlite3 --build-from-source`.*

3.  **Database Setup**:
    The system uses SQLite. To create the database and seed initial users:
    ```bash
    node seed.js
    ```

4.  **Run the Application**:
    ```bash
    npm start
    ```
    or for development:
    ```bash
    npm run dev
    ```

5.  **Access**:
    Open [http://localhost:3000](http://localhost:3000) in your browser.

## Default Credentials

- **Admin**:
    - Email: `admin@hit.ac.zw`
    - Password: `password`

- **Guard**:
    - Email: `guard@hit.ac.zw`
    - Password: `password`

## Features

- **Authentication**: Role-based access (Admin/Guard).
- **Visitor Management**: Add, Search, and List Visitors.
- **Check-in**: Register entry with a unique Pass Code.
- **Check-out**: effective exit tracking.
- **Reporting**:
    - Active Visitors List.
    - Daily Log filtered by Date and Gate.
    - CSV Export for daily logs.

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite (Sequelize ORM)
- **Frontend**: EJS Templates, Bootstrap 5

## Testing

Run the database connection test:
```bash
node test_db.js
```
