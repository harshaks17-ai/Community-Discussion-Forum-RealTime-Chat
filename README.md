# PulseForum - Community Discussion Forum with Real-Time Chat

PulseForum is a full-stack MERN community platform that combines forum discussions with live chat. Users can register, login, create discussion threads, comment, vote, search by topic, receive notifications, and join Socket.IO chat rooms with presence and typing indicators.

## Problem Statement

Students, online learning groups, clubs, teams, and support communities often need two kinds of communication:

- Long-form forum discussions for questions, answers, tags, comments, and searchable knowledge.
- Real-time chat for quick collaboration, live updates, and community presence.

PulseForum combines both in one project and demonstrates industry-style full-stack development.

## Features

- JWT register and login
- Protected React routes
- Discussion CRUD foundation
- Tags, search, views, pinned status, vote counts
- Comments and accepted-answer workflow
- Socket.IO channel chat
- Discussion-specific chat rooms
- Online presence list
- Typing indicator
- Notifications API
- Lightweight moderation endpoint
- Seed script with sample users, discussions, comments, messages, and notifications
- Responsive modern UI

## Tech Stack

Option A - Easy:
React, Express, local JSON/mock data, simple CSS.

Option B - Intermediate, selected for this project:
React, Node.js, Express.js, MongoDB, Mongoose, JWT, Socket.IO, CSS modules/global CSS.

Option C - Advanced:
React/Next.js, TypeScript, Redis adapter for Socket.IO, Elasticsearch, Docker, CI/CD, cloud deployment.

The selected option is best for students because it is complete enough for proof of work while still understandable.

## Architecture

```text
User
  -> React Client
    -> REST API requests with JWT
      -> Express Controllers
        -> Mongoose Models
          -> MongoDB

React Client
  -> Socket.IO client
    -> Socket.IO server
      -> rooms: global, discussion:<id>, dm:<userId>
      -> events: message:send, message:new, typing:start, typing:update, presence:update
```

## Main Workflow

```text
register -> login -> dashboard -> create discussion -> open discussion
-> add comments -> join discussion chat room -> send real-time messages
-> receive notifications -> capture screenshots -> push to GitHub
```

## Folder Structure

```text
Community-Discussion-Forum-RealTime-Chat/
  client/
    src/
      components/
      pages/
      services/
      sockets/
  server/
    config/
    controllers/
    middleware/
    models/
    routes/
    sockets/
  docs/
  README.md
```

## API Endpoints

Auth:

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

Discussions:

- `GET /api/discussions?q=&tag=&sort=`
- `POST /api/discussions`
- `GET /api/discussions/stats/summary`
- `GET /api/discussions/:id`
- `POST /api/discussions/:id/vote`
- `PATCH /api/discussions/:id/moderate`

Comments:

- `POST /api/comments/:discussionId`
- `POST /api/comments/:id/vote`
- `POST /api/comments/:id/accept`

Messages and notifications:

- `GET /api/messages?channel=global`
- `GET /api/notifications`
- `PATCH /api/notifications/read`

## Socket.IO Events

Client sends:

- `room:join`
- `message:send`
- `typing:start`
- `typing:stop`

Server emits:

- `room:joined`
- `message:new`
- `typing:update`
- `presence:update`
- `notification:new`

## How To Run

1. Install Node.js and MongoDB.
2. Start MongoDB locally.
3. Copy environment files:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

On Windows PowerShell:

```powershell
Copy-Item server/.env.example server/.env
Copy-Item client/.env.example client/.env
```

4. Install dependencies:

```bash
npm run install:all
```

5. Seed demo data:

```bash
npm run seed
```

6. Start both apps:

```bash
npm run dev
```

Open:

- Frontend: `http://localhost:5173`
- Backend health: `http://localhost:5000/api/health`

Demo login:

- Email: `aarav@example.com`
- Password: `password123`

## Screenshots To Capture

- Register page
- Login page
- Dashboard
- Create discussion page
- Discussion detail page
- Comment section
- Real-time chat section
- Online users indicator
- Notification profile page
- MongoDB sample data
- API testing in Postman/Thunder Client
- GitHub repository preview

## GitHub Upload Steps

```bash
git init
git add .
git commit -m "Initial MERN forum and realtime chat project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/Community-Discussion-Forum-RealTime-Chat.git
git push -u origin main
```

Never upload `.env`. Use `.env.example` for public configuration examples.

Suggested repo description:

> MERN community forum with real-time Socket.IO chat, JWT auth, MongoDB models, notifications, search, comments, and modern React UI.

Suggested topics:

`mern`, `react`, `nodejs`, `express`, `mongodb`, `socket-io`, `jwt`, `forum`, `chat-app`, `full-stack-project`

## Interview Preparation

1. Explain your project.
Answer: PulseForum is a MERN community platform where users create discussion threads, comment, vote, search topics, and chat in real time using Socket.IO. It proves I can build REST APIs, authentication, MongoDB schemas, React UI, and real-time communication.

2. Why did you use Socket.IO?
Answer: Socket.IO gives reliable event-based real-time communication and supports rooms, presence, typing indicators, and message broadcasting.

3. How does JWT authentication work here?
Answer: After login/register the server signs a token with the user id. The React client stores it and sends it as a Bearer token. Middleware verifies the token and attaches the user to the request.

4. What are the main MongoDB collections?
Answer: Users, Discussions, Comments, Messages, and Notifications.

5. How does search work?
Answer: The Discussion schema has a text index on title, body, and tags. The API uses MongoDB text search when the query parameter is provided.

6. How do rooms work in chat?
Answer: The client emits `room:join`; the server joins that socket to the room. Messages are emitted only to users inside the same room.

7. What would you improve next?
Answer: Add file uploads, rich-text editor, DM inbox, Redis Socket.IO adapter, automated tests, and deployment.

8. How did you handle protected pages?
Answer: React checks for a saved token using `ProtectedRoute`. The backend still verifies every protected API request.

9. What is lightweight moderation?
Answer: Moderators can pin, flag, lock, or mark discussions answered through a protected moderation endpoint.

10. Why is this useful?
Answer: It solves community knowledge sharing and instant communication in one platform, suitable for students, companies, classrooms, and support forums.

