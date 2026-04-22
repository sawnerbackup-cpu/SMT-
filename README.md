# STP Consultancy & Turnkey Solutions

Full-stack web application built with React, Node.js, and Express.

## Tech Stack

**Frontend:**
- React 18
- React Router
- Axios
- Vite

**Backend:**
- Node.js
- Express
- CORS

## Project Structure

```
SMT project/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── main.jsx
│   └── package.json
├── server/          # Express backend
│   ├── server.js
│   └── package.json
└── package.json     # Root package
```

## Installation

1. Install all dependencies:
```bash
npm run install-all
```

Or install separately:
```bash
cd server && npm install
cd ../client && npm install
```

## Development

Run both client and server concurrently:
```bash
npm run dev
```

Or run separately:
```bash
# Terminal 1 - Backend (port 5000)
npm run server

# Terminal 2 - Frontend (port 3000)
npm run client
```

## Production Build

1. Build the React app:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

The Express server will serve the built React app from `client/dist`.

## API Endpoints

- `GET /api/projects` - Get all ongoing projects
- `GET /api/services` - Get consultancy and turnkey services
- `GET /api/technologies` - Get STP technologies
- `POST /api/contact` - Submit contact form

## Features

- Responsive design
- Smooth scrolling navigation
- Dynamic data from API
- Modern UI with professional styling
- SEO-friendly structure

## Configuration

Update contact information in the Contact section:
- Office address
- Phone number
- Email address

## License

© 2024 STP Consultancy & Turnkey Solutions. All rights reserved.
