# Role-Based Music Player

A full-stack music streaming application built with the MERN stack, featuring role-based authentication and artist-only music uploads.

## Features

- User and artist registration and login.
- JWT authentication using HTTP-only cookies.
- Role-based authorization and protected routes.
- Artist-only music uploads.
- Music file storage using ImageKit.
- Authenticated users and artists can browse and listen to uploaded music.
- Artist usernames displayed alongside uploaded music.
- Responsive user interface.
- Automated backend tests using Jest and Supertest.
- Docker multi-stage build with Express serving the production frontend.

## Tech Stack

Frontend
- React 19
- Vite
- Tailwind CSS 4
- React Router
- Axios

Backend
- Node.js
- Express 5
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Multer
- ImageKit

Testing & Deployment
- Jest
- Supertest
- Docker
- AWS ECR
- AWS ECS

## Application Architecture

The React frontend communicates with the Express REST API. MongoDB stores application data, while ImageKit handles music file storage.

For production, the frontend is built into static files and served by Express. Both frontend and backend are packaged into a single Docker image.


## Project Structure

Role-Based-Music-Player/
├── Backend/
│   ├── public/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── app.js
│   ├── tests/
│   └── server.js
├── Frontend/
├── Dockerfile
└── .dockerignore
```

## Installation and Setup

Clone the repository:

```Inside VS COde terminal
git clone https://github.com/Hassan-Kaleem-Ullah/Role-Based-Music-Player.git
cd Role-Based-Music-Player
```

### Backend Setup

```terminal
cd Backend
npm install
```

Create a `.env` file inside the `Backend` directory:

```env
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
JWT_SECRET=your_jwt_secret
MONGO_URL=your_mongodb_connection_string
```

Start the backend:

```terminal
node server.js
```

### Frontend Setup

Open another terminal:

```terminal
cd Frontend
npm install
npm run dev
```

## Running Tests

From the `Backend` directory:

```terminal
npm test
```

## Docker Deployment

Run these commands from the project root:

Build the image:

```terminal
docker build -t role-based-music-player .
```

Run the container:

```terminal
docker run -p 4000:3000 --env-file Backend/.env role-based-music-player
```

Open the application:

`http://localhost:4000`

## Author

**Hassan Kaleem Ullah**

[GitHub Profile](https://github.com/Hassan-Kaleem-Ullah)