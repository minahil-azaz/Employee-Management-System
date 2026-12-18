# Employee Management System

A full-stack (MERN) Employee Management System for managing employees, attendance, leave requests and payslips. It has separate dashboards for **Admins** and **Employees**, and uses background jobs for automatic checkouts and email reminders.

## Features

**Admin**
- Dashboard with an overview of the company
- Add, edit and delete employees
- Approve or reject leave applications
- Generate payslips for employees

**Employee**
- Personal dashboard
- Check in and check out, and view attendance history and stats
- Apply for leave and track its status
- View and print payslips
- Update profile and change password

**Background jobs (Inngest)**
- **Auto checkout**: an employee who forgets to check out is checked out automatically 9 hours after check-in. The day is marked as Full, Half or Short based on hours worked.
- **Leave reminder**: an email goes out if a leave request is still pending after 24 hours.
- **Absent reminder**: a daily job at 10:00 AM (Pakistan time) emails employees who haven't marked attendance.

## Tech Stack

| Part | Technologies |
| --- | --- |
| Frontend | React 19, Vite, Tailwind CSS 4, React Router 7, lucide-react, react-hot-toast, date-fns |
| Backend | Node.js, Express 5, MongoDB with Mongoose, JWT, bcrypt, Multer |
| Jobs & email | Inngest, Nodemailer |
| Deployment | Vercel (client and server) |

## Project Structure

```
Employee Management System/
├── client/                 # React + Vite frontend
│   └── src/
│       ├── components/     # UI components (attendance, leaves, payslip, forms…)
│       ├── pages/          # Dashboard, Employee, Attendance, Leaves, PaySlips, Settings…
│       └── data/           # Static data and dummy data
├── server/                 # Express backend
│   ├── config/             # MongoDB and Nodemailer setup
│   ├── controllers/        # Route logic
│   ├── middleware/         # Auth and admin protection
│   ├── models/             # Mongoose models (User, Employee, Attendance, Leave, Payslip)
│   ├── routes/             # API routes
│   ├── inngest/            # Background jobs
│   ├── seed.js             # Creates the first admin user
│   └── server.js           # App entry point
└── assets/                 # Shared assets and email template
```

## Getting Started

### Prerequisites
- Node.js 18 or newer
- A MongoDB database (local or MongoDB Atlas)
- SMTP credentials for sending emails

### 1. Clone the repository

```bash
git clone https://github.com/minahil-azaz/Employee-Management-System.git
cd Employee-Management-System
```

### 2. Set up the server

```bash
cd server
npm install
```

Create a `server/.env` file:

```env
PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

# Email (Nodemailer)
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password
SENDER_EMAIL=your_sender_email

# Used by the seed script to create the first admin
ADMIN_EMAIL=admin@example.com

# Set to 1 when running the Inngest dev server locally
INNGEST_DEV=1
```

Create the admin account, then start the server:

```bash
npm run seed      # creates the admin with temporary password: Admin@123
npm run server    # starts with nodemon on http://localhost:4000
```

Change the temporary admin password after your first login.

To run the background jobs locally, start the Inngest dev server in another terminal:

```bash
npx inngest-cli@latest dev -u http://localhost:4000/api/inngest
```

### 3. Set up the client

```bash
cd ../client
npm install
npm run dev       # opens on http://localhost:5173
```

## API Endpoints

Every route except login needs a JWT token. Routes marked **Admin** are for admins only.

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/session` | Get the current session |
| POST | `/api/auth/change-password` | Change password |
| GET | `/api/employees` | List employees (Admin) |
| POST | `/api/employees` | Create an employee (Admin) |
| PUT | `/api/employees/:id` | Update an employee (Admin) |
| DELETE | `/api/employees/:id` | Delete an employee (Admin) |
| GET / PUT | `/api/profile` | Get or update your profile |
| GET | `/api/attendance` | Get attendance records |
| POST | `/api/attendance` | Check in or check out |
| GET | `/api/leaves` | List leave applications |
| POST | `/api/leaves` | Apply for leave |
| PUT | `/api/leaves/:id` | Update leave status |
| GET | `/api/payslips` | List payslips |
| GET | `/api/payslips/:id` | Get one payslip |
| POST | `/api/payslips` | Create a payslip (Admin) |
| GET | `/api/dashboard` | Dashboard data |
| GET | `/api/dbstatus` | Database connection status |
| — | `/api/inngest` | Inngest endpoint for background jobs |

## Scripts

**Server** (`server/`)
- `npm run server`: start in development with nodemon
- `npm start`: start in production
- `npm run seed`: create the admin user

**Client** (`client/`)
- `npm run dev`: start the dev server
- `npm run build`: build for production
- `npm run preview`: preview the production build
- `npm run lint`: run ESLint

## Deployment

Both `client` and `server` include a `vercel.json` and can be deployed to Vercel as separate projects. On the server project, add the same environment variables from `.env` in the Vercel dashboard. The server connects to MongoDB automatically when it runs on Vercel.

## Author

**Minahil Azaz** · [GitHub](https://github.com/minahil-azaz)
