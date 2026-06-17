# AI & Robotics Summer Workshop Platform

A premium EdTech web application for registering and exploring the **AI & Robotics Summer Workshop 2026** (targeted at ages 8-14). 

The user interface features a high-fidelity dark-grid design with neon green and lime accents, closely mimicking the playful yet premium aesthetics of **Kidrove.com** while maintaining complete originality. It uses custom animated vector robot illustrations, glowing neon boundaries, dynamic timeline tracking, interactive FAQ accordions, and celebratory successes (confetti + notifications) upon form validation.

---

## 🛠️ Technology Stack

- **Frontend (Client)**: 
  - [React.js](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) (built with [Vite](https://vitejs.dev/))
  - [Tailwind CSS](https://tailwindcss.com/) for layout styling
  - [Framer Motion](https://www.framer.com/motion/) for fluid page animations
  - [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/) for data schema validation
  - [Canvas Confetti](https://www.npmjs.com/package/canvas-confetti) for registration celebration effects

- **Backend (Server)**:
  - [Express.js](https://expressjs.com/) on Node.js + TypeScript
  - [Mongoose](https://mongoosejs.com/) for database schema mapping
  - [Zod](https://zod.dev/) for API schema validation

- **Database**:
  - [MongoDB](https://www.mongodb.com/) (with automatic fallback to an in-memory simulation if MongoDB is not running locally).

---

## 📦 Directory Structure

```text
├── client/                     # React Frontend App
│   ├── src/
│   │   ├── components/         # Modular layout segments
│   │   │   ├── GlowCard.tsx    # Glow hovering frame wrapper
│   │   │   ├── Navbar.tsx      # Sticky headers with responsive hamburger
│   │   │   ├── Hero.tsx        # Title section, stats cards, and SVG animation
│   │   │   ├── WhyChoose.tsx   # Core value propositions
│   │   │   ├── WorkshopDetails.tsx # Age, timing, fee, and live start specs
│   │   │   ├── LearningOutcomes.tsx # 6 outcomes cards with neon glow borders
│   │   │   ├── Timeline.tsx    # Vertical weeks 1 to 4 syllabus timeline
│   │   │   ├── Testimonials.tsx # Star-rated parent review cards
│   │   │   ├── FaqAccordion.tsx # Expanding questions accordion
│   │   │   ├── RegistrationForm.tsx # Hook forms + Zod check + backend POST
│   │   │   └── Footer.tsx      # Contact, site map, and social anchors
│   │   ├── App.tsx             # Assembly entry point
│   │   ├── index.css           # Styling directives, grids, custom scrollbars
│   │   └── main.tsx            # DOM mounting
│   ├── tailwind.config.js      # Color system (#050505, #00FF88) & transitions
│   └── tsconfig.json           # Frontend TS guidelines
│
├── server/                     # Express.js Server
│   ├── src/
│   │   ├── models/
│   │   │   └── Enquiry.ts      # Mongoose schema for database entries
│   │   └── index.ts            # App configurations, Zod validation, and routes
│   ├── tsconfig.json           # Backend TS guidelines
│   └── .env.example            # Environment variables placeholder
│
├── package.json                # Monorepo workspaces coordinator
└── README.md                   # Setup manual
```

---

## 🚀 Quick Start Guide

### 1. Prerequisite Installations
Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 2. Install All Dependencies
Run the command below from the **root directory** of the project. This will automatically install packages for the root runner, client, and server:
```bash
npm run install:all
```

### 3. Setup Environmental Variables
Create a `.env` file in the `server/` directory:
```bash
cd server
cp .env.example .env
```
Inside `server/.env`, verify the default settings:
```ini
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/ai-robotics-workshop
CLIENT_URL=http://localhost:5173
```

### 4. Run Locally (Concurrent Development Mode)
Run the following script at the project root to run both the Vite frontend server and nodemon backend server concurrently:
```bash
npm run dev
```
- **Frontend URL**: [http://localhost:5173](http://localhost:5173)
- **Backend URL**: [http://localhost:5000](http://localhost:5000)

*Note: If MongoDB is not active on your machine, the server will output a warning log and automatically fallback to an in-memory database simulator so you can fully submit form registers without database dependency blocks.*

---

## 🔌 API Documentation

### Register Workshop Enquiry

- **Endpoint**: `/api/enquiry`
- **Method**: `POST`
- **Content-Type**: `application/json`

**Request Body**:
```json
{
  "name": "Devansh Patel",
  "email": "devansh@example.com",
  "phone": "9876543210"
}
```

**Validation Bounds**:
- `name`: String, non-empty, auto-trimmed.
- `email`: String, must resolve to a valid email structure, auto-lowercased.
- `phone`: String, must represent exactly 10 digits (`/^\d{10}$/`).

**Successful Response (201 Created)**:
```json
{
  "success": true,
  "message": "Your registration enquiry has been received successfully!",
  "data": {
    "_id": "648f58b09f...",
    "name": "Devansh Patel",
    "email": "devansh@example.com",
    "phone": "9876543210",
    "createdAt": "2026-06-18T02:00:00.000Z"
  },
  "database": "mongodb"
}
```

**Validation Error Response (400 Bad Request)**:
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "phone": ["Phone number must be exactly 10 digits"]
  }
}
```

---

## 🌐 Deployment Configurations

### Frontend (Vite) on Vercel
Deploy the `client/` folder to Vercel. A template config is provided at `client/vercel.json` to handle SPA route redirection if routing is added later.

### Backend on Render
Create a Web Service on Render and point it to the repository.
- **Root Directory**: `server`
- **Build Command**: `npm install && npm run build`
- **Start Command**: `npm run start`
- Add environment variables in Render: `PORT`, `MONGODB_URI` (a MongoDB Atlas cluster link), and `CLIENT_URL` (your deployed Vercel frontend URL).
