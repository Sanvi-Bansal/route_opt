# 🚗 RouteOpt — Smart Vehicle Route & Fuel Cost Optimizer

---

## 📌 About the Project

**RouteOpt** is a web-based Vehicle Route & Fuel Cost Optimization platform that helps users plan efficient routes for multiple delivery or pickup locations.

Instead of manually deciding the order of stops, RouteOpt uses mathematical distance calculations and route optimization algorithms to determine an efficient visiting sequence.

Users can add multiple stops using geographical coordinates, calculate distances, optimize routes, and estimate fuel consumption and travel costs.

The project also includes user authentication, route history, stop management, and a dashboard. All persistent application data is managed using **MongoDB Atlas**.

RouteOpt has three development versions:

- **CE1:** Original frontend developed using HTML, CSS and JavaScript.
- **CE2:** Backend implementation using Node.js, Express.js and MongoDB.
- **FE:** React-based frontend developed as an improved version of the original interface.

---

## ✨ Key Features

### 📍 Smart Route Optimization
- Add multiple delivery or pickup locations.
- Enter geographical coordinates (latitude and longitude).
- Calculate distances between different stops.
- Generate an efficient visiting order using route optimization algorithms.
- Display the optimized route and total distance.

### ⛽ Fuel Cost Estimation
- Enter vehicle mileage.
- Enter current fuel price.
- Calculate estimated fuel consumption.
- Calculate the approximate total fuel cost for the optimized route.

### 🔐 User Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected backend routes.
- Individual user accounts and data.

### 📦 Stop Management
- Add and manage delivery stops.
- Update or delete individual stops.
- Save named groups of stops.
- Retrieve previously saved stop sets.

### 📊 Dashboard
- View previously optimized routes.
- Access route history.
- View optimization statistics.
- Track total distance and estimated fuel expenses.

### 💾 Database Integration
- MongoDB Atlas for cloud-based data storage.
- MongoDB collections for users, stops and route plans.
- Persistent storage of user and route information.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend (CE1) | HTML5, CSS3, JavaScript |
| Frontend (FE) | React.js, JavaScript |
| Backend (CE2) | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | REST APIs |
| Development Tools | VS Code, Git, GitHub, Postman |

---

## 🧠 Algorithms & Concepts

### 1. Haversine Formula

The Haversine formula calculates the geographical distance between two points on Earth using their latitude and longitude coordinates.

It is used to calculate the approximate straight-line distance between stops.

### 2. Nearest Neighbor Algorithm

RouteOpt uses the Nearest Neighbor heuristic to generate an efficient visiting order.

**Working:**
1. Start from the first location.
2. Find the nearest unvisited location.
3. Move to that location.
4. Mark it as visited.
5. Repeat until all locations have been visited.
6. Return to the starting location.

The algorithm provides an efficient approximate solution but does not guarantee the globally shortest route.

### 3. Fuel Consumption Calculation

**Fuel Required:**

`Fuel Required = Total Distance / Vehicle Mileage`

**Estimated Fuel Cost:**

`Fuel Cost = Fuel Required × Fuel Price`

---

## 🏗️ Project Structure

The GitHub repository is organized into three main folders:

```text
route_opt/
│
├── CE1/                  # Original JavaScript Frontend
│
├── CE2/                  # Backend
│
├── FE/                   # React Frontend
|
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run RouteOpt locally.

### Prerequisites

Make sure you have installed:

- Node.js and npm
- Git
- MongoDB Atlas account
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd route_opt
```

### 2. Setup the Backend (CE2)

Navigate to the backend folder:

```bash
cd CE2
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the CE2 folder and configure the following variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_jwt_secret
JWT_EXPIRES_IN=7d
```

Replace the MongoDB URI with your own MongoDB Atlas connection string.

Start the backend server:

```bash
npm run dev
```

Alternatively:

```bash
npm start
```

The backend will run at:

`http://localhost:5000`

### 3. Run the Original Frontend (CE1)

Open another terminal:

```bash
cd CE1
```

Open `index.html` using the VS Code Live Server extension.

### 4. Run the React Frontend (FE)

Open another terminal:

```bash
cd FE
npm install
npm run dev
```

Open the local URL displayed by Vite or your configured React development server.

**Note:** The React frontend should be configured to communicate with the backend running on port 5000. The exact frontend start command depends on the scripts configured in its `package.json`.

---

## 🔌 Backend API Overview

The backend provides REST API endpoints for authentication, stop management and route optimization.

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/me` | Update user details |
| DELETE | `/api/auth/me` | Delete user account |

### Stop Management APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/stops` | Retrieve user stops |
| POST | `/api/stops` | Add a new stop |
| PUT | `/api/stops/:id` | Update a stop |
| DELETE | `/api/stops/:id` | Delete a stop |
| DELETE | `/api/stops` | Clear all stops |
| GET | `/api/stops/sets/list` | Retrieve saved stop sets |
| POST | `/api/stops/sets` | Save a stop set |
| DELETE | `/api/stops/sets/:name` | Delete a stop set |

### Route Optimization APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/routes/optimize` | Optimize a route |
| GET | `/api/routes` | Retrieve route history |
| GET | `/api/routes/stats/summary` | Retrieve route statistics |
| GET | `/api/routes/:id` | Retrieve a specific route |
| PUT | `/api/routes/:id` | Update a route |
| DELETE | `/api/routes/:id` | Delete a route |
| DELETE | `/api/routes` | Clear route history |

---

## 🗄️ Database Design

RouteOpt uses MongoDB Atlas to store application data.

The backend uses Mongoose models for managing the following collections:

| Collection | Purpose |
|---|---|
| Users | Stores user account information and hashed passwords |
| Stops | Stores geographical coordinates and user stop information |
| RoutePlans | Stores optimized route information and route history |

Each user's saved stops and route plans are associated with their account.

---

## 📸 Application Screenshots

### 1. Home Page
<img width="959" height="473" alt="image" src="https://github.com/user-attachments/assets/ab362632-667e-4802-9bc2-b47c964f226c" />

### 2. Authentication
<img width="959" height="473" alt="image" src="https://github.com/user-attachments/assets/3001972b-667b-40fc-b0bf-39e50d1ff5ec" />

### 3. Route Optimizer with Optimized Route Results
<img width="959" height="474" alt="Screenshot 2026-12-11 125014" src="https://github.com/user-attachments/assets/0b924d57-9d91-4fa4-b02b-4fab441839e7" />

### 4. Dashboard
<img width="959" height="471" alt="Screenshot 2026-12-11 125126" src="https://github.com/user-attachments/assets/00b5ce23-645c-49bc-8d9d-dfb09d3c68ff" />

---

## 🔗 Deployed Links

Frontend - https://routeopt-vite-frontend.onrender.com/
Backend - https://routeopt-backend.onrender.com/

---

## 🔮 Future Enhancements

- Interactive map integration.
- Real-time traffic-based route optimization.
- Address-to-coordinate geocoding.
- Advanced route optimization algorithms.
- Multiple vehicle support.
- Delivery time-window management.
- Improved fuel consumption predictions.
- Export optimized routes and reports.
- Enhanced analytics and visualizations.

---

## 👩‍💻 Team & Contributions

RouteOpt was developed collaboratively as a team project.

The development involved:
- Frontend development using HTML, CSS, JavaScript and React.
- Backend development using Node.js and Express.js.
- Database design and MongoDB Atlas integration.
- Authentication and API development.
- Route optimization algorithm implementation.
- Testing, debugging and documentation.

---

## 🎯 Project Objective

The primary objective of RouteOpt is to demonstrate how algorithmic problem-solving, full-stack development and database integration can be combined to address a real-world vehicle routing problem.

By combining geographical distance calculations, route optimization, fuel cost estimation and persistent cloud storage, RouteOpt aims to make route planning more efficient and accessible.
