# Pokedex

A full-stack web application for browsing and exploring Pokemon data, built with the MERN stack (MongoDB, Express, React, Node.js) and TypeScript. The application features user authentication, paginated Pokemon listings, detailed Pokemon information, and an intuitive user interface.

## Features

- 🔐 **User Authentication**: Secure login system with JWT tokens
- 📱 **Responsive Design**: Modern UI built with styled-components and Radix UI
- 🔍 **Search Functionality**: Real-time search through Pokemon names
- 📊 **Sorting Options**: Sort Pokemon by number or name
- ♾️ **Infinite Scroll**: Automatically loads more Pokemon as you scroll
- 📄 **Pokemon Details**: Detailed view with stats, abilities, types, and descriptions
- 🧭 **Navigation**: Navigate between Pokemon with next/previous buttons
- 🎨 **Type-based Theming**: Dynamic color themes based on Pokemon types

## Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Styled Components** - CSS-in-JS styling
- **React Router** - Client-side routing
- **Radix UI** - Accessible UI components
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **Axios** - HTTP client for PokeAPI integration

### DevOps
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

### External APIs
- **PokeAPI.co** - Pokemon data source

## Prerequisites

Before you begin, ensure you have the following installed:

- [Docker](https://www.docker.com/get-started) (version 20.10 or higher)
- [Docker Compose](https://docs.docker.com/compose/install/) (version 2.0 or higher)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pokedex
   ```

2. **Start the application with Docker Compose**
   ```bash
   docker compose up --build
   ```

   This command will:
   - Build the MongoDB, backend, and frontend containers
   - Start all services
   - Create a default admin user (see [Default Credentials](#default-credentials))

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - MongoDB: localhost:27017

## Usage

### Login
1. Navigate to http://localhost:3000
2. Use the default credentials:
   - Username: `admin`
   - Password: `admin`

### Browse Pokemon
- View paginated list of Pokemon on the home page
- Use the search bar to filter Pokemon by name
- Sort Pokemon by number or name using the sort dropdown
- Scroll down to automatically load more Pokemon

### View Pokemon Details
- Click on any Pokemon card to view detailed information
- Navigate between Pokemon using the left/right chevron buttons
- View Pokemon stats, abilities, types, weight, height, and description

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
  - Body: `{ "username": "string", "password": "string" }`
  - Returns: `{ "token": "string", "user": { "id": "string", "username": "string" } }`

### Pokemon (Protected - Requires JWT Token)
- `GET /api/pokemons` - Get paginated list of Pokemon
  - Query Parameters:
    - `page` (optional): Page number (default: 1)
    - `limit` (optional): Items per page (default: 21)
    - `sortBy` (optional): Sort by "number" or "name" (default: "number")
  - Returns: `{ "data": Pokemon[], "pagination": PaginationInfo }`

- `GET /api/pokemons/:id` - Get detailed Pokemon information
  - Returns: `{ "id": number, "name": string, "imageUrl": string, "types": string[], "weight": number, "height": number, "abilities": string[], "stats": {...}, "description": string }`

## Project Structure

```
pokedex/
├── backend/
│   ├── src/
│   │   ├── index.ts              # Express server setup
│   │   ├── middleware/
│   │   │   └── auth.ts           # JWT authentication middleware
│   │   ├── models/
│   │   │   └── User.ts           # User Mongoose model
│   │   └── routes/
│   │       ├── auth.ts           # Authentication routes
│   │       └── pokemons.ts       # Pokemon API routes
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── pages/
│   │   │   │   ├── Home/         # Home page components
│   │   │   │   ├── Login/        # Login page
│   │   │   │   └── PokemonDetail/ # Pokemon detail page
│   │   │   └── ProtectedRoute.tsx
│   │   ├── contexts/
│   │   │   ├── AuthContext.tsx   # Authentication context
│   │   │   └── PokemonContext.tsx # Pokemon data context
│   │   ├── config/
│   │   │   └── api.ts            # API configuration
│   │   ├── theme/                # Theme configuration
│   │   ├── utils/                # Utility functions
│   │   └── assets/               # Icons and images
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
│
└── docker-compose.yml            # Docker services configuration
```

## Default Credentials

The application automatically creates a default user on first startup:

- **Username**: `admin`
- **Password**: `admin`

## Development

### Running Locally (Without Docker)

#### Backend
```bash
cd backend
npm install
npm run dev
```

#### Frontend
```bash
cd frontend
npm install
npm start
```

### Environment Variables

#### Backend
Create a `.env` file in the `backend` directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://admin:admin@localhost:27017/pokedex?authSource=admin
JWT_SECRET=your-secret-key
```

#### Frontend
The frontend automatically detects the API URL based on the hostname. No environment variables are required.

### Docker Commands

- **Start services**: `docker compose up`
- **Start in background**: `docker compose up -d`
- **Rebuild containers**: `docker compose up --build`
- **Stop services**: `docker compose down`
- **Stop and remove volumes**: `docker compose down -v`
- **View logs**: `docker compose logs -f [service-name]`

## Styling
Each component has its own styles file (e.g., `ComponentName.styles.tsx`) following the project's styling pattern.

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

