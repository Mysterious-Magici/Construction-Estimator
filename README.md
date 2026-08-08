# Construction Estimator

A simple **Construction Estimator** web application built using the **MERN Stack**. The application helps users estimate the approximate construction cost for common residential spaces such as **rooms and balconies** based on dimensions, materials, and selected construction parameters.

## 🚀 Features

* Estimate construction cost for a **Room**
* Estimate construction cost for a **Balcony**
* Calculate approximate area based on length and width
* Estimate material/construction cost based on user inputs
* Simple and user-friendly interface
* Responsive design
* REST API-based backend
* MongoDB database integration

## 🛠️ Tech Stack

**Frontend**

* React.js
* HTML5
* CSS3
* JavaScript

**Backend**

* Node.js
* Express.js

**Database**

* MongoDB
* Mongoose

**Architecture**

* MERN Stack
* REST API

## 📂 Project Structure

```text
Construction-Estimator/
│
├── client/                 # React frontend
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/                 # Node.js + Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── config/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ How It Works

1. User selects the type of construction, such as **Room** or **Balcony**.
2. User enters required dimensions such as length and width.
3. The application calculates the approximate construction area.
4. Based on the selected construction parameters, the estimated cost is calculated.
5. The estimated result is displayed to the user.

### Example

```text
Construction Type: Room
Length: 12 ft
Width: 10 ft

Area = 12 × 10
     = 120 sq. ft.

Estimated Cost = Area × Rate per sq. ft.
```

> **Note:** The estimator provides an approximate cost and should not be treated as a professional construction quotation. Actual costs may vary depending on location, materials, labour charges, design, and market prices.

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/construction-estimator.git
cd construction-estimator
```

### 2. Install Frontend Dependencies

```bash
cd client
npm install
```

### 3. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 5. Start the Backend

```bash
cd server
npm start
```

### 6. Start the Frontend

```bash
cd client
npm start
```

The application will then be available on the local development server.

## 🎯 Project Objective

The main objective of this project is to develop a simple web-based tool that demonstrates how construction cost estimation can be digitized using a modern full-stack JavaScript technology.

It also provides practical experience with:

* React component development
* REST API development
* Express.js routing
* MongoDB database operations
* CRUD operations
* Form handling and validation
* Frontend-backend integration

## 🔮 Future Improvements

* Add estimation for **kitchens, bathrooms, floors, and complete houses**
* Add different material quality options
* Add labour cost estimation
* Add location-based construction rates
* Generate downloadable **PDF quotations**
* Add user authentication
* Store and manage previous estimates
* Add an admin dashboard for managing construction rates

## 👨‍💻 Author

**Your Name**

Built as a MERN Stack project for learning and practical application development.

## 📄 License

This project is open-source and available for educational and personal use.
