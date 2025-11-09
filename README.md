# Learning Map Generator

An AI-powered interactive learning path generator built with React, Express, MongoDB, and Google Gemini API.

## Features

- Generate structured learning maps for any topic
- AI-powered content using Google Gemini API
- Interactive React Flow visualization
- Save and retrieve learning history
- Support for different learning levels (Beginner, Intermediate, Advanced)
- Responsive design with modern UI

## Tech Stack

- **Frontend**: React 19 + Vite + Tailwind CSS + React Flow
- **Backend**: Express.js + Node.js
- **Database**: MongoDB with Mongoose
- **AI**: Google Gemini API
- **Styling**: Tailwind CSS v4

## Project Structure

\`\`\`
learning-map-app/
├── frontend/                 # React + Vite frontend
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── utils/           # Utility functions
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
├── backend/                  # Express backend
│   ├── models/              # MongoDB schemas
│   ├── routes/              # API routes
│   ├── services/            # Business logic
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── README.md
\`\`\`

## Setup Instructions

### Backend Setup

1. Navigate to backend directory:
   \`\`\`bash
   cd backend
   npm install
   \`\`\`

2. Create `.env` file with required environment variables:
   \`\`\`
   MONGODB_URI=your_mongodb_connection_string
   GEMINI_API_KEY=your_gemini_api_key
   PORT=5000
   \`\`\`

3. Start the backend:
   \`\`\`bash
   npm run dev
   \`\`\`

### Frontend Setup

1. Navigate to frontend directory:
   \`\`\`bash
   cd frontend
   npm install
   \`\`\`

2. Create `.env.local` file:
   \`\`\`
   VITE_API_URL=http://localhost:5000
   \`\`\`

3. Start the frontend:
   \`\`\`bash
   npm run dev
   \`\`\`

## API Endpoints

### Generate Learning Map
- **POST** `/api/generate-map`
- Body: `{ topic: string, level?: 'beginner' | 'intermediate' | 'advanced' }`
- Response: Learning map with nodes and connections

### Get Map by ID
- **GET** `/api/map/:id`
- Response: Full learning map document

### Recent Maps
- **GET** `/api/history/recent`
- Response: Last 10 generated maps

### Search Maps
- **GET** `/api/history/search?q=query`
- Response: Search results for maps

## Environment Variables

### Backend (.env)
- `MONGODB_URI`: MongoDB connection string
- `GEMINI_API_KEY`: Google Gemini API key
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)

### Frontend (.env.local)
- `VITE_API_URL`: Backend API URL (default: http://localhost:5000)

## Development

### Frontend Development
- Vite dev server runs on http://localhost:5173
- Hot module replacement enabled
- Tailwind CSS with v4 configuration

### Backend Development
- Express server runs on http://localhost:5000
- Nodemon watches for changes
- CORS enabled for frontend requests

## Building & Deployment

### Frontend
\`\`\`bash
cd frontend
npm run build
# Output: dist/ directory ready for Vercel
\`\`\`

### Backend
- Deploy to Render or Railway
- Ensure environment variables are set in deployment platform

## Usage

1. Enter a topic you want to learn
2. Select your learning level
3. Click "Generate Learning Map"
4. View the interactive learning path
5. Click on nodes to see details and resources
6. Access previous maps from the history sidebar

## Features Explained

### Interactive Visualization
- Nodes represent topics/concepts
- Connections show prerequisite relationships
- Click nodes to expand and see resources

### AI Generation
- Gemini API creates structured learning paths
- Customized by difficulty level
- Includes diverse resource types

### History Management
- Auto-save all generated maps
- Search previous maps by topic
- Quick reload of saved maps

## Error Handling

- Network errors are caught and displayed
- Invalid topics are validated on client
- API failures show meaningful error messages
- Missing resources default gracefully

## Future Enhancements

- Export maps as PDF or images
- Collaborative learning paths
- Progress tracking
- User authentication
- Personalized recommendations
- Advanced visualization options

## License

MIT
