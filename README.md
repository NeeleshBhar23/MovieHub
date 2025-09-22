MovieHub - Recommendation Board
A full-stack web application where users can suggest, vote on, and discuss their favorite movies. This project was built as a full-stack intern assignment.

➡️ Live Demo Link Here sostituire con il proprio link Vercel.

Features
User Authentication: Secure user registration and login using JWT.

Movie Suggestions: Authenticated users can suggest new movies with a title and description.

Voting System: Users can upvote or downvote movie suggestions (one vote per user per movie).

Ranking: The main page displays movies sorted by their score (upvotes - downvotes).

Discussion: Users can post comments on each movie suggestion.

Admin Moderation: Users with an 'admin' role can delete any movie or comment.

Technologies Used
Frontend: React, Axios

Backend: Node.js, Express.js

Database: MongoDB (with Mongoose)

Authentication: JSON Web Tokens (JWT), bcryptjs

Deployment: Backend on Render, Frontend on Vercel

Database Schema
Here is the Entity-Relationship Diagram for the application.

You can take a screenshot of your diagram from a tool like dbdiagram.io and place it in your project folder, then link it here:
![Database Schema](./schema.png)

Code snippet

erDiagram
    USERS ||--o{ MOVIES : "suggests"
    USERS ||--o{ VOTES : "casts"
    USERS ||--o{ COMMENTS : "writes"
    MOVIES ||--o{ VOTES : "receives"
    MOVIES ||--o{ COMMENTS : "has"

    USERS {
        string id PK
        string name
        string email
        string password_hash
        string role
        datetime created_at
    }
    MOVIES {
        string id PK
        string title
        string description
        string added_by FK
        datetime created_at
    }
    VOTES {
        string id PK
        string user_id FK
        string movie_id FK
        string vote_type
        datetime created_at
    }
    COMMENTS {
        string id PK
        string user_id FK
        string movie_id FK
        string body
        datetime created_at
    }
API Endpoints
Method	Endpoint	Description	Protected
POST	/api/auth/register	Register a new user	No
POST	/api/auth/login	Log in a user	No
GET	/api/movies	Get all movies, ranked by score	No
POST	/api/movies	Suggest a new movie	Yes
DELETE	/api/movies/:movieId	Delete a movie (Admin only)	Admin
POST	/api/movies/:movieId/vote	Cast or update a vote on a movie	Yes
GET	/api/comments/:movieId	Get all comments for a movie	No
POST	/api/comments/:movieId	Post a new comment on a movie	Yes
DELETE	/api/comments/:commentId	Delete a comment (Admin only)	Admin
Local Setup Instructions
Prerequisites
Node.js (v18 or later)

MongoDB (A local instance or a free cloud instance from MongoDB Atlas)

Git

1. Clone the Repository
Bash

git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
2. Backend Setup
Bash

# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Create a .env file and add your environment variables
touch .env
Your backend/.env file should look like this:

PORT=5001
MONGODB_URI="your_mongodb_connection_string_here"
JWT_SECRET="your_strong_jwt_secret_here"
Bash

# Start the backend server
npm start
3. Frontend Setup
Bash

# Open a new terminal and navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Create a .env file
touch .env
Your frontend/.env file should look like this:

REACT_APP_API_URL=http://localhost:5001/api
Bash

# Start the frontend development server
npm start
The application should now be running at http://localhost:3000.

AI Usage
This project was developed with the assistance of an AI programming partner (Google's Gemini).

Where was it used?
It was primarily used for getting the basic idea of the project which accelerated the setup process. It was also consulted to assist in debugging challenging issues, such as routing errors (404s, 401s) and configuration problems. Finally, it provided a structured guide for the multi-step deployment process.

Why was it helpful?
Using an AI assistant was helpful for streamlining the workflow and overcoming specific blockers. Instead of spending extensive time on configuration or cryptic errors, I could get targeted guidance, allowing me to focus more on implementing the core application logic and understanding the underlying concepts of the MERN stack.

What did you learn?
This process reinforced my understanding of full-stack architecture and the importance of a well-structured API. I gained practical experience in systematically debugging authentication and routing issues and learned a repeatable workflow for deploying modern web applications from development to production.
