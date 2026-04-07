# 🌍 Real-Time Collaborative Code Editor

A full-stack web application that enables users from around the world to **collaborate and code in real-time on a shared editor**. Built with modern technologies and deployed using Docker and AWS ECS, this project showcases real-time communication, cloud deployment, and scalable architecture.

---

## 🚀 Features

* 🔐 User login-based access
* 🧑‍💻 Real-time collaborative coding (multiple users, same editor)
* ⚡ Live synchronization using WebSockets
* 🎨 Monaco Editor (VS Code-like experience)
* 🌐 Global accessibility via cloud deployment
* 🐳 Dockerized application
* ☁️ Deployed on AWS ECS

---

## 🛠️ Tech Stack

### Frontend

* React.js (Vite setup)
* Monaco Code Editor

### Backend

* Node.js
* Express.js
* Socket.io (real-time communication)
* Yjs (CRDT-based collaboration engine)

### DevOps & Deployment

* Docker (multi-stage build)
* AWS ECS (Elastic Container Service)
* Application Load Balancer

---

## 📁 Project Structure

```
project-root/
│
├── backend/
│   ├── node_modules/
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend/
│   ├── node_modules/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   │   ├── App.jsx
│   │   │   └── App.css
│   │   ├── assets/
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── eslint.config.js
│
├── Dockerfile
├── .dockerignore
├── .gitignore
└── README.md
```

---

## 🧠 How It Works

1. Users log in and access the shared coding interface.
2. The frontend (React + Monaco) captures code changes.
3. Changes are sent to the backend using Socket.io.
4. Yjs ensures real-time synchronization across all connected users.
5. All users see updates instantly in the shared editor.

---

## 🐳 Docker Setup

This project uses a **multi-stage Docker build**:

### Step 1: Frontend Build

* Builds React app using Vite
* Generates static files (`dist/`)

### Step 2: Backend Setup

* Copies backend code
* Installs dependencies
* Serves frontend build from backend (`/public`)

---

### ▶️ Run with Docker

```bash
docker build -t live-code-editor .
docker run -p 5000:5000 live-code-editor
```

---

## ⚙️ Local Development

### 1. Clone the repo

```bash
git clone https://github.com/your-username/live-code-editor.git
cd live-code-editor
```

---

### 2. Run Backend

```bash
cd backend
npm install
npm run dev
```

---

### 3. Run Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## ☁️ Deployment (AWS ECS)

This project is deployed using AWS ECS as part of learning cloud infrastructure.

### Deployment Steps:

1. Build Docker image
2. Push image to AWS ECR
3. Create ECS Cluster & Service
4. Configure Application Load Balancer
5. Connect domain via DNS

---

## 🌐 Domain Setup

* Main domain used for portfolio
* Subdomain used for this project (e.g. `project.yourdomain.com`)
* Connected via DNS (GoDaddy / Route 53)

---

## 🚧 Future Improvements

* 🧑‍🤝‍🧑 Room-based collaboration (multiple sessions)
* 💾 Persistent storage (save/load code)
* 🗣️ Real-time chat feature
* ▶️ Code execution support
* 🔒 Authentication & authorization enhancements

---

## 📌 Note

This is my **first project deployed using AWS ECS**, demonstrating:

* Containerization with Docker
* Real-time systems using WebSockets
* Scalable deployment on cloud infrastructure

---

## 🙌 Acknowledgements

* Monaco Editor (Microsoft)
* React ecosystem
* Yjs community
* AWS documentation

---

## ⭐ Support

If you like this project, consider giving it a star on GitHub!
