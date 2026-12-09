# HER, UNBOUND.
HER, UNBOUND. is a gentle self-love and identity app for women of color and young women finding their identity andmoving forward through mental health situations. We focus on self love, self worth, and  finding the power to accomplish any and every task, goal no matter how big or small. Users set "Soft Power Moves" (goals), take tiny actions matched to their mood, watch their finished work bloom as flowers, and write private journal entries in "Soul Pages." The live app is at TODO frontend URL and the live API is at TODO backend URL. The backend runs on Render's free tier, so the first request after a quiet period can take up to a minute.

# Features:
Users can register, log in, and log out, and their session is kept in the browser. 
In the Dream Vault, a user picks a mood (Cloud, DayDream, Main Character, or Hermit) to get a quote and a tiny action, or writes their own.
 Soft Power Moves can be created, viewed, edited, and deleted, each with a name, category, description, and a status of Someday, Blooming, or Bloomed. Tiny actions can live inside a move or stand alone as "Just for today," and they move between the same three statuses.
 Soul Pages is a private journal with categories, a read and edit pop-up, and a category filter.
 Users can only see and change their own data.
 
 extra features: may be added after main project submission: 
 (Everything marked Bloomed appears as a flower on the Bloom page. . Self Care offers affirmations, a counter, and a reflection box.)

# Tech Stack
The frontend uses React with Vite, react-router-dom, the Context API, and custom hooks. The backend uses Node.js, Express, MongoDB Atlas, and Mongoose, with JWT for authentication and bcrypt for password hashing in a pre-save hook. Both parts are deployed on Render: the API as a Web Service and the frontend as a Static Site.

# Data Models
There are four Mongoose models. User has a username, email, and hashed password. 
Journey (a Soft Power Move) has a name, description, category, status, and an owner referencing User.

TinyAction has a title, description, mode, status, an optional journey referencing Journey, and an owner referencing User. 

Journal has a caption, content, category, and an owner referencing User.

# Run It Locally
Clone the repo. In the `backend` folder, run `npm install`, create a `.env` file with `MONGO_URI` (your MongoDB Atlas connection string) and `JWT_SECRET` (any secret text), then start the server with `npx nodemon` or `node index.js`. It runs on port 3002. In the `frontend` folder, run `npm install`, create a `.env` file with `VITE_API_URL=http://localhost:3002`, and start it with `npm run dev`.

## API Endpoints
All routes except register and login require the header `Authorization: Bearer <token>`.

Users: `POST /api/users/register` creates an account and returns a token, and `POST /api/users/login` logs in and returns a token.

Journeys: `GET /api/journeys` lists my journeys, `POST /api/journeys` creates one, and `GET`, `PUT`, and `DELETE /api/journeys/:id` read, update, or delete one I own (deleting also removes its tiny actions).

Tiny actions in a journey: `GET` and `POST /api/journeys/:journeyId/actions` list and add actions in a journey I own, and `PUT` and `DELETE /api/journeys/:journeyId/actions/:id` update or delete one.

Standalone "Just for today" actions: `GET` and `POST /api/actions` list and create actions with no journey, and `PUT` and `DELETE /api/actions/:id` update or delete one.

Bloom: `GET /api/bloom` returns my Bloomed journeys and tiny actions.

Journal: `GET /api/journal` lists my entries (with an optional `?category=` filter), `POST /api/journal` creates one, and `GET`, `PUT`, and `DELETE /api/journal/:id` read, update, or delete one I own.

# Authorization
The owner is always taken from the JWT and never from the request body. The API returns 401 for a missing or invalid token, 403 when the user does not own the resource, and 404 when it is not found.

# Known Limitations
Sessions last 3 hours, then the user logs in again. The Self Care counter resets on refresh. A Library page that lists completed work with search is planned but not built yet.

Bertyne Ganthier
Frontend : https://her-unbound.onrender.com
Backend: https://her-unbound-api.onrender.com