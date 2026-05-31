# 💸 Expense Tracker

A full stack expense tracking web app built with React and Django.

## Features
- Add expenses with a title, amount, and category
- Delete expenses
- Automatically calculates total spending
- Data is saved to a database

## Tech Stack
- **Frontend:** React, Axios
- **Backend:** Django, Django REST Framework
- **Database:** SQLite

## How to Run

### Backend
cd backend
python manage.py runserver

### Frontend
cd frontend
npm start

Then open http://localhost:3000 in your browser.

## Project Structure
expense-tracker/
├── backend/ # Django REST API
│ ├── expenses/ # Expense model, views, serializers
│ └── backend/ # Django settings and URLs
└── frontend/ # React app
└── src/
└── App.js # Main React component