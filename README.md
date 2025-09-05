# Math Quiz — Fullstack (React + Node + MySQL)


## Prerequisites
- Node.js 18+
- MySQL Server (use MySQL Workbench if you like)
- VS Code



## 1) Start the backend
cd backend

node server.js
```
Backend runs at **http://localhost:5000**.
## 3) Start the frontend

cd frontend
npm start
```
Frontend runs at **http://localhost:3000** and proxies API requests to the backend automatically.

## Where to add more questions(you can add more questions also)
- Add rows into the `questions` table using Workbench:  
  `INSERT INTO questions (category, question, option_a, option_b, option_c, option_d, correct_option) VALUES ('TSD','A bus travels 96 km at 32 km/h. Time?', '2 hrs','3 hrs','1.5 hrs','4 hrs','a');`

## Files you may edit
- `frontend/src/Quiz.jsx` — main quiz logic (timer, stop/resume, submit, skip).
- `frontend/src/styles.css` — site-wide styling (no Tailwind needed).
- `backend/server.js` — API endpoints.
- `backend/db/*.sql` — schema and seed data.

Enjoy!
