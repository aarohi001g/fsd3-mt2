# Campus Lost and Found Portal
# backend URL (render)
https://campus-lost-found-api-fsd3-mt2.onrender.com

# frontend URL (vercel)
https://fsd3-mt2-plum.vercel.app/


# github link
https://github.com/aarohi001g/fsd3-mt2v

## Project Description

A web-based Campus Lost and Found Portal that helps students report, browse, and manage lost and found belongings.

## Technology Stack

- Frontend: React.js (Vite)
- Backend: Node.js
- API Framework: Express.js
- Database: MongoDB
- ODM: Mongoose
- API Communication: Fetch API

## Project Structure

fsd3-mt2/
├── frontend/
├── backend/
└── README.md

## Main Features

1. Dashboard with report statistics.
2. Report lost or found items.
3. Browse all reported items.
4. Search items by name.
5. Filter items by type and category.
6. View complete item details.
7. Update item status.
8. Delete item reports.

## Database

Database Name: CampusLostFoundDB
Collection Name: items

## How to Run the Project

### Backend

cd backend
npm install
npm run dev

### Frontend

cd frontend
npm install
npm run dev

## API Endpoints

| Method | Endpoint       | Description          |
| ------ | -------------- | -------------------- |
| POST   | /api/items     | Create item          |
| GET    | /api/items     | Get all items        |
| GET    | /api/items/:id | Get item details     |
| PUT    | /api/items/:id | Update item          |
| DELETE | /api/items/:id | Delete item          |
| GET    | /api/dashboard | Dashboard statistics |

## Student Details

Name: Aarohi Gupta
Roll Number: 2500320100009

