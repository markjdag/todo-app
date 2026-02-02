# Todo List Web Application

A full-stack todo list application built with React, Express, and PostgreSQL (Neon).

## Features

- Create, read, update, and delete todos
- Mark todos as complete/incomplete
- Set priority levels (High, Medium, Low)
- Add due dates with overdue detection
- Categorize todos
- Add multiple tags to todos
- Filter by category, priority, and completion status
- Responsive design

## Tech Stack

**Frontend:**
- React 18
- Vite

**Backend:**
- Node.js
- Express
- node-postgres (pg)

**Database:**
- PostgreSQL (Neon)

## Prerequisites

- Node.js (v21.7.1 or higher)
- A Neon account with a PostgreSQL database

## Setup Instructions

### 1. Database Setup

1. Go to [Neon](https://neon.tech) and create an account if you don't have one
2. Create a new project and database
3. Copy your connection string (it should look like: `postgresql://username:password@ep-xxx-xxx.region.aws.neon.tech/dbname?sslmode=require`)

### 2. Create Database Table

Connect to your Neon database and run the following SQL:

```sql
CREATE TABLE todos (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT false,
  priority VARCHAR(20) CHECK (priority IN ('low', 'medium', 'high')),
  due_date TIMESTAMP,
  category VARCHAR(100),
  tags TEXT[],
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### 3. Environment Configuration

1. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your Neon connection string:
   ```
   DATABASE_URL=your_neon_connection_string_here
   ```

### 4. Install Dependencies

**Install server dependencies:**
```bash
cd server
npm install
```

**Install client dependencies:**
```bash
cd ../client
npm install
```

### 5. Run the Application

**Terminal 1 - Start the backend server:**
```bash
cd server
npm run dev
```
The server will run on http://localhost:5000

**Terminal 2 - Start the frontend:**
```bash
cd client
npm run dev
```
The app will run on http://localhost:5173

### 6. Access the Application

Open your browser and go to: http://localhost:5173

## API Endpoints

- `GET /api/todos` - Get all todos (supports query params: category, priority, completed)
- `GET /api/todos/:id` - Get a single todo
- `POST /api/todos` - Create a new todo
- `PUT /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo
- `GET /api/health` - Health check endpoint

## Project Structure

```
todo-app/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── TodoList.jsx
│   │   │   ├── TodoItem.jsx
│   │   │   ├── TodoForm.jsx
│   │   │   └── FilterBar.jsx
│   │   ├── services/       # API calls
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                 # Express backend
│   ├── db.js              # Database connection
│   ├── server.js          # Express app & routes
│   └── package.json
├── .env                   # Environment variables (not in git)
├── .env.example          # Example environment file
└── README.md
```

## Usage

1. **Add a Todo**: Fill out the form on the left side with title (required), description, priority, due date, category, and tags
2. **Edit a Todo**: Click the "Edit" button on any todo item
3. **Mark Complete**: Click the checkbox next to a todo to mark it as complete/incomplete
4. **Delete a Todo**: Click the "Delete" button on any todo item
5. **Filter Todos**: Use the filter bar to show todos by category, priority, or completion status

## Development

**Backend (Server):**
- The server uses nodemon for auto-reload during development
- Database connection is configured in `server/db.js`
- API routes are in `server/server.js`

**Frontend (Client):**
- Built with Vite for fast development
- Proxy configuration in `vite.config.js` routes `/api/*` requests to the backend

## Production Build

**Build the frontend:**
```bash
cd client
npm run build
```

The build output will be in `client/dist/`

## Troubleshooting

**Database connection errors:**
- Make sure your `.env` file has the correct DATABASE_URL
- Verify your Neon database is running and accessible
- Check that the database table has been created

**Cannot connect to backend:**
- Ensure the server is running on port 5000
- Check the proxy configuration in `vite.config.js`

**Module errors:**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

## License

ISC
