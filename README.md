# 📊 SQI Diagnostic Platform
A full-stack **Student Quality Index (SQI)** diagnostic system that evaluates student performance using weighted scoring and behavioral analytics.

## 🏗 Tech Stack

**Frontend**
- Next
- Tyoescript
- Runs on: `http://localhost:3000`

**Backend**
- Node.js
- Express
- JWT Authentication
- Runs on: `http://localhost:5000`

**Database**
- PostgreSQL
- Managed via pgAdmin 4

---

# 🚀 Getting Started
Follow the steps below to set up the project locally.
---

# 1️⃣ Prerequisites

Make sure you have installed:
- Node.js (v18+ recommended)
- npm
- PostgreSQL
- pgAdmin 4

---

# 2️⃣ Database Setup (PostgreSQL + pgAdmin 4)

## Step 1: Create Database

Open **pgAdmin 4** → Create a new database:
Database Name: dasc
Owner: postgres

---

## Step 2: Backend Environment Variables

Create a `.env` file inside the **backend** folder:
DB_USER=postgres
DB_HOST=localhost
DB_NAME=dasc
DB_PASSWORD=986961
DB_PORT=5432
PORT=5000
JWT_SECRET=your_super_secret_key


---

# 3️⃣ Create Required Tables

Run the following SQL in pgAdmin Query Tool.

---

## 🔐 Admin Table

```sql
CREATE TABLE admin (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    name VARCHAR(255),
    role VARCHAR(50) DEFAULT 'admin',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE diagnostic_prompt (
    id SERIAL PRIMARY KEY,
    prompt_text TEXT NOT NULL,
    version VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE sqi_result (
    id SERIAL PRIMARY KEY,
    student_id VARCHAR(100),
    overall_sqi NUMERIC,
    result_json JSONB,
    computed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

  CREATE TABLE student_attempts (
    id SERIAL PRIMARY KEY,
    student_id VARCHAR(100),
    raw_data JSONB,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

4️⃣ Backend Setup (Port 5000)
Navigate to backend folder:
cd ./server/

npm install

npm run dev

npm start

http://localhost:5000

5️⃣ Frontend Setup (Port 3000)
Navigate to frontend folder:
cd diagnostic-agent

npm install

npm run dev

http://localhost:3000


🔐 Authentication Overview
Admin passwords are securely hashed using bcrypt
JWT tokens are generated upon successful login
JWT is stored in HTTP-only cookies
Middleware verifies token for protected routes
Stateless authentication (no server-side session storage)

📊 SQI Engine Overview
The backend computes:
Per-question weighted scoring
Importance, difficulty, and type multipliers
Behavioral adjustments:
Slow solve penalty (>1.5x time)
Very slow penalty (>2x time)
Marked review penalty
Revisit bonus (if corrected)
Concept-level SQI
Topic-level SQI
Overall SQI (normalized between 0–100)
Ranked weak concepts for summary agent
Engine versioning is tracked in metadata.


🧪 Optional: Create Initial Admin
Generate a hashed password:
bcrypt.hash("admin123", 10)

Insert into database:
INSERT INTO admin (email, password, name, role)
VALUES ('admin@example.com', 'HASHED_PASSWORD_HERE', 'Admin', 'admin');

✅ Running the Full System
Start PostgreSQL
Start Backend (localhost:5000)
Start Frontend (localhost:3000)
Login as admin
Upload student attempt data
Compute SQI and view diagnostics
