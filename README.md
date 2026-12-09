# RouteOpt – Vehicle Route & Fuel Cost Optimizer

RouteOpt is a web-based application designed to optimize vehicle routes and reduce fuel costs by finding efficient travel paths between multiple stops.

## Project Structure

```text
RouteOpt/
├── CE1/    # Original project
├── CE2/    # Backend with Node.js, Express and MongoDB
├── FE/     # React frontend
├── README.md
└── .gitignore
```

## Technologies Used

- HTML, CSS and JavaScript
- React.js and Vite
- Node.js and Express.js
- MongoDB and Mongoose
- JWT Authentication
- Git and GitHub

## Project Components

### CE1 – Initial Implementation
Original web application with route optimization functionality.

### CE2 – Backend Development
- MVC architecture
- Node.js and Express.js
- MongoDB database integration
- JWT-based authentication
- Stop and route CRUD operations
- Server-side route optimization

### FE – React Frontend
- React-based user interface
- User registration and login
- Dashboard and stop management
- Route optimization interface
- Integration with backend APIs

## How to Run

### Backend

```bash
cd CE2
npm install
```

Configure the `.env` file using `.env.example`, then:

```bash
npm start
```

### Frontend

Open another terminal:

```bash
cd FE
npm install
npm run dev
```

Open the local URL displayed by Vite.

## Team

Developed as part of the RouteOpt academic project.