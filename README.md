# Shopping Cart Project

## Tech Used
- Backend: Go (Gin, GORM)
- Frontend: React
- Auth: Token-based

## Run Instructions

### Backend
```
cd backend
go mod tidy
go run main.go
```

### Frontend
```
cd frontend
npm install
npm run dev
```

## Endpoints
- POST /users
- POST /users/login
- GET /items
- POST /carts (with token)
- POST /orders (with token)