# Math Quiz — Fullstack (React + Node + MySQL)

This is a ready-to-run quiz game with a 30s timer, stop/resume, skipped review, beautiful UI, and MySQL persistence.

## Prerequisites
- Node.js 18+
- MySQL Server (use MySQL Workbench if you like)
- VS Code

## 1) Set up the database
1. Open **MySQL Workbench** ➜ open a SQL tab.
2. Run the SQL from `backend/db/schema.sql`.
3. Then run `backend/db/seed.sql` to insert ~20 sample questions.
   - This creates DB **quiz_app** with `questions` and `results` tables.

## 2) Start the backend
```bash
cd backend
cp .env.example .env   # on Windows, just create .env with the same contents
# Edit .env to put your MySQL root password if you have one
npm install
npm start
```
Backend runs at **http://localhost:5000**.

## 3) Start the frontend
```bash
cd frontend
npm install
npm start
```
Frontend runs at **http://localhost:3000** and proxies API requests to the backend automatically.

## Where to add more questions
- Add rows into the `questions` table using Workbench:  
  `INSERT INTO questions (category, question, option_a, option_b, option_c, option_d, correct_option) VALUES ('TSD','A bus travels 96 km at 32 km/h. Time?', '2 hrs','3 hrs','1.5 hrs','4 hrs','a');`

## Files you may edit
- `frontend/src/Quiz.jsx` — main quiz logic (timer, stop/resume, submit, skip).
- `frontend/src/styles.css` — site-wide styling (no Tailwind needed).
- `backend/server.js` — API endpoints.
- `backend/db/*.sql` — schema and seed data.

Enjoy!