# 🚗 Vehicle Management System

A modern Vehicle Management System built using **HTML, CSS, JavaScript, Node.js, Express.js, MySQL, and AdminLTE**. The system helps organizations manage vehicles, drivers, trips, maintenance, and fuel records through an intuitive web interface.

---

## 📌 Features

### Authentication
- User Login
- User Registration
- JWT Authentication
- Role-Based Access Control

### Dashboard
- Total Vehicles
- Total Drivers
- Total Trips
- Vehicles Under Maintenance
- Fuel Consumption Summary
- Charts and Reports

### Vehicle Management
- Add Vehicle
- Edit Vehicle
- Delete Vehicle
- Search Vehicles
- Vehicle Status
- Vehicle Details

### Driver Management
- Add Driver
- Edit Driver
- Delete Driver
- Driver Assignment
- Driving Licence Information

### Trip Management
- Create Trips
- Assign Driver
- Assign Vehicle
- Trip History

### Maintenance
- Record Maintenance
- Maintenance History
- Upcoming Services

### Fuel Management
- Fuel Records
- Fuel Cost Tracking
- Fuel Consumption Reports

### Reports
- Vehicle Reports
- Driver Reports
- Fuel Reports
- Maintenance Reports
- Export to PDF
- Export to Excel

---

# 🛠 Technologies Used

## Frontend

- HTML5
- CSS3
- JavaScript (ES6)
- Bootstrap 4
- AdminLTE 3
- jQuery
- DataTables
- SweetAlert2
- Chart.js

## Backend

- Node.js
- Express.js

## Database

- MySQL

## Authentication

- JWT (JSON Web Token)
- bcryptjs

---

# 📂 Project Structure

```
vehicle-management-system/

│
├── client/
│   ├── css/
│   ├── js/
│   ├── images/
│   ├── dashboard/
│   ├── vehicles/
│   ├── drivers/
│   ├── trips/
│   ├── maintenance/
│   ├── fuel/
│   ├── login.html
│   └── index.html
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── .env
│
├── package.json
├── README.md
└── .gitignore
```

---

# ⚙ Installation

## Clone the repository

```bash
git clone https://github.com/yourusername/vehicle-management-system.git
```

Go into the project folder.

```bash
cd vehicle-management-system
```

---

## Install Dependencies

```bash
npm install
```

---

## Configure Environment Variables

Create a `.env` file inside the **server** folder.

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=vehicle_management

JWT_SECRET=your_secret_key
```

---

## Create Database

Open phpMyAdmin and create:

```
vehicle_management
```

Import the SQL file or create the required tables.

---

## Run the Server

```bash
npm start
```

or

```bash
node server.js
```

Server URL

```
http://localhost:5000
```

---

# 📡 API Endpoints

## Authentication

| Method | Endpoint |
|---------|----------|
| POST | /api/v1/auth/login |
| POST | /api/v1/auth/register |
| GET | /api/v1/auth/profile |

---

## Vehicles

| Method | Endpoint |
|---------|----------|
| GET | /api/v1/vehicles |
| GET | /api/v1/vehicles/:id |
| POST | /api/v1/vehicles |
| PUT | /api/v1/vehicles/:id |
| DELETE | /api/v1/vehicles/:id |

---

## Drivers

| Method | Endpoint |
|---------|----------|
| GET | /api/v1/drivers |
| POST | /api/v1/drivers |
| PUT | /api/v1/drivers/:id |
| DELETE | /api/v1/drivers/:id |

---

## Trips

| Method | Endpoint |
|---------|----------|
| GET | /api/v1/trips |
| POST | /api/v1/trips |
| PUT | /api/v1/trips/:id |
| DELETE | /api/v1/trips/:id |

---

## Fuel

| Method | Endpoint |
|---------|----------|
| GET | /api/v1/fuel |
| POST | /api/v1/fuel |
| PUT | /api/v1/fuel/:id |
| DELETE | /api/v1/fuel/:id |

---

## Maintenance

| Method | Endpoint |
|---------|----------|
| GET | /api/v1/maintenance |
| POST | /api/v1/maintenance |
| PUT | /api/v1/maintenance/:id |
| DELETE | /api/v1/maintenance/:id |

---

# 🔒 Security

- JWT Authentication
- Password Hashing (bcryptjs)
- Protected API Routes
- CORS Enabled
- Environment Variables
- Input Validation

---

# 📸 Screenshots

Add screenshots here after completing the project.

Example:

```
screenshots/

dashboard.png
vehicles.png
drivers.png
maintenance.png
reports.png
login.png
```

---

# 🚀 Future Improvements

- GPS Vehicle Tracking
- Email Notifications
- SMS Alerts
- Driver Mobile App
- Fuel Analytics
- Vehicle Document Management
- Service Scheduling
- Dark Mode
- Multi-Company Support

---

# 👨‍💻 Author

**Emmanuel Ayub**

Diploma in Computer Programming

Co-operative University of Kenya

---

# 📄 License

This project is licensed under the MIT License.

---

# ⭐ Acknowledgements

- Node.js
- Express.js
- MySQL
- AdminLTE
- Bootstrap
- Font Awesome
- DataTables
- SweetAlert2
- Chart.js
