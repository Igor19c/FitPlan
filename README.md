# \# FitPlan

# 

# Workout plan generator: builds a personal workout from the user's available time, goal, level and equipment, guides the user through it, logs the results and tracks progress.

# 

# Course 10266 – Web Platform Development. Authors: Kristina Goldin, Igor Cicati.

# 

# \## Tech stack

# 

# \- Client: React (Vite)

# \- Server: Node.js + Express

# \- Database: MySQL

# \- Auth: JWT

# \- API testing: Postman

# 

# \## Project structure

# 

# ```

# fitplan/

# ├── client/    # React app

# ├── server/    # Express API

# └── README.md

# ```

# 

# \## First-time setup (each participant)

# 

# Prerequisites: Git, Node.js (LTS), MySQL, VS Code, Postman.

# 

# ```bash

# git clone <repository-url>

# cd fitplan

# 

# cd server

# npm install

# cp .env.example .env

# cd ../client

# npm install

# ```

# 

# Edit `server/.env` with your local database credentials. Never commit `.env`.

# 

# \## Running

# 

# Two terminals:

# 

# ```bash

# \# Terminal 1 – server (port 3000)

# cd server

# npm run dev

# 

# \# Terminal 2 – client (port 5173)

# cd client

# npm run dev

# ```

# 

# Server health check: http://localhost:3000/api/health returns `{"status":"ok"}`.

# 

# \## Task split

# 

# \*\*Kristina\*\*

# \- Server: database, profile and dashboard, workout generator, calories feature

# \- Client: app structure and navigation, register / login / home screens

# 

# \*\*Igor\*\*

# \- Server: auth and permissions, exercises and equipment, manual plans, workout log, swap-exercise feature

# \- Client: exercises library and exercise details screens

# 

# Shared: Postman collection for all endpoints. Deadlines are in section 7 of the specification document.

