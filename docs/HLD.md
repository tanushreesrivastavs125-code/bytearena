# ByteArena — High-Level Design

## 1. System Overview

ByteArena is a full-stack gamified software-development learning platform.

It combines structured learning, practice, AI assistance, and game-based progression into a single experience.

The core learning loop is:

~~~text
Learn
  ↓
Practice
  ↓
Quest
  ↓
Earn XP
  ↓
Level Up
  ↓
Unlock Area
  ↓
Boss Battle
  ↓
Reward
  ↓
Kingdom Progression
  ↓
Continue Learning
~~~

The system consists of:

- React frontend
- Node.js + Express backend
- MongoDB
- PostgreSQL
- External LLM API
- Authentication and authorization
- Learning and progression engine
- Quest and reward system
- Boss Battle system
- Leaderboard and Guild system
- Kingdom progression

The frontend communicates only with the backend.

The backend acts as the central application layer between the frontend, databases, and external AI service.

---

## 2. System Architecture

ByteArena follows a client-server architecture.

### 2.1 High-Level Architecture

~~~text
                         USER
                           |
                           v
                  +------------------+
                  |  React Frontend  |
                  +------------------+
                           |
                       REST API
                           |
                           v
                  +------------------+
                  | Node.js +        |
                  | Express Backend  |
                  +------------------+
                     |       |      |
                     |       |      |
                     v       v      v
              +---------+ +----------+ +-------------+
              | MongoDB | |PostgreSQL| |  LLM API   |
              +---------+ +----------+ +-------------+
                   |           |            |
                   v           v            v
              Learning      Users,       AI Mentor
              Content,      Guilds,
              Quests,       Relations
              Questions
~~~

### 2.2 Request Flow

~~~text
User
  ↓
React Frontend
  ↓
REST API Request
  ↓
Express Middleware
  ↓
Controller
  ↓
Service Layer
  ↓
Database / LLM API
  ↓
Response
  ↓
React Frontend
~~~

The backend is the central layer responsible for validating requests and applying application rules.

Important values such as XP, rewards, scores, and progression are controlled by the backend.

---

## 3. Frontend Architecture

ByteArena uses React for the frontend.

The frontend is responsible for:

- Rendering the user interface
- Client-side routing
- Managing UI state
- Fetching backend data
- Displaying learning content
- Displaying quests and rewards
- Handling quizzes
- Displaying Boss Battles
- Displaying Kingdom progression
- Displaying leaderboards
- Providing the AI Mentor interface

### 3.1 Frontend Structure

~~~text
frontend/
│
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── learning/
│   │   ├── quests/
│   │   ├── boss/
│   │   ├── kingdom/
│   │   └── ai/
│   │
│   ├── pages/
│   │   ├── Login/
│   │   ├── Signup/
│   │   ├── Dashboard/
│   │   ├── Learning/
│   │   ├── Practice/
│   │   ├── Boss/
│   │   ├── Kingdom/
│   │   ├── Leaderboard/
│   │   ├── AI Mentor/
│   │   └── Profile/
│   │
│   ├── hooks/
│   ├── services/
│   ├── context/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
│
└── package.json
~~~

### 3.2 Component Architecture

The frontend uses reusable React components.

Examples include:

- Navbar
- Sidebar
- ProtectedRoute
- XPBar
- LevelCard
- QuestCard
- TopicCard
- QuizQuestion
- BossHealthBar
- RewardModal
- AchievementCard
- KingdomRegion
- LeaderboardTable
- LoadingState
- ErrorState
- AIChatBox

Component composition keeps UI elements reusable and reduces duplication.

### 3.3 Application Pages

Main pages include:

- Login
- Signup
- Dashboard
- Learning Paths
- Topic Details
- Practice
- Quiz
- Boss Battle
- Kingdom
- Leaderboard
- AI Mentor
- Profile

### 3.4 Client-Side Routing

React Router will manage navigation.

~~~text
/
├── /login
├── /signup
│
└── /app
    ├── /dashboard
    ├── /learning
    ├── /learning/:topicId
    ├── /practice
    ├── /quiz/:quizId
    ├── /boss/:bossId
    ├── /kingdom
    ├── /leaderboard
    ├── /ai-mentor
    └── /profile
~~~

Authenticated routes will be protected.

### 3.5 State Management

React's built-in state management will be used.

`useState` will manage local UI state such as:

- Form inputs
- Quiz answers
- Selected options
- Modal visibility
- Loading states

`useEffect` will handle side effects such as:

- Fetching data
- Updating data after actions
- Synchronizing required application state

React Context may be used for small pieces of global state such as authentication information.

### 3.6 API Communication

Frontend API communication will be separated into a service layer.

~~~text
React Component
      ↓
API Service
      ↓
Express REST API
      ↓
Backend Service
      ↓
Database / LLM
~~~

The frontend will not directly access databases or the LLM API.

### 3.7 Loading and Error States

API-dependent screens will handle:

- Loading
- Success
- Empty state
- Error
- Retry

This prevents broken or confusing UI when requests fail.

### 3.8 Forms and Validation

Login, signup, and other forms will use controlled React inputs.

Client-side validation provides immediate feedback.

Server-side validation remains authoritative because client-side validation cannot be trusted.

### 3.9 Responsive Design

The interface will support:

- Desktop
- Laptop
- Tablet
- Mobile

The gaming visual identity will remain consistent across screen sizes.

---

## 4. Backend Architecture

ByteArena uses Node.js and Express for the backend.

The backend is responsible for:

- REST APIs
- Authentication
- Authorization
- Request validation
- Business logic
- XP calculation
- Quest completion
- Reward processing
- Boss evaluation
- Progress tracking
- Achievement checking
- Database communication
- AI communication
- Error handling

### 4.1 Backend Structure

~~~text
backend/
│
├── src/
│   ├── routes/
│   ├── controllers/
│   ├── services/
│   ├── middleware/
│   ├── models/
│   ├── validators/
│   ├── utils/
│   ├── config/
│   └── app.js
│
├── server.js
└── package.json
~~~

### 4.2 Backend Layers

#### Routes

Routes define API endpoints.

#### Controllers

Controllers handle HTTP requests and responses.

#### Services

Services contain application and business logic.

Examples:

- XP calculation
- Quest completion
- Reward processing
- Boss scoring
- Achievement checking
- Kingdom unlocking
- AI request processing

#### Middleware

Middleware handles cross-cutting concerns such as:

- Authentication
- Request validation
- Authorization
- Error handling

#### Validators

Validators check incoming request data before business logic is executed.

#### Models

Models define database-related data structures and operations.

### 4.3 Backend Request Flow

~~~text
Request
  ↓
Route
  ↓
Middleware
  ↓
Controller
  ↓
Service
  ↓
Database / External API
  ↓
Response
~~~

Business logic remains separate from the HTTP layer.

---

## 5. REST API Architecture

ByteArena uses RESTful APIs.

Main API groups include:

~~~text
/api/auth
/api/users
/api/learning
/api/practice
/api/quests
/api/bosses
/api/kingdom
/api/leaderboard
/api/guilds
/api/ai
~~~

Example operations:

~~~text
POST /api/auth/register
POST /api/auth/login

GET  /api/learning/topics
GET  /api/learning/topics/:topicId

POST /api/practice/submit

GET  /api/quests
POST /api/quests/:questId/complete

GET  /api/bosses/:bossId
POST /api/bosses/:bossId/submit

GET  /api/kingdom
GET  /api/leaderboard

GET  /api/guilds
POST /api/guilds
POST /api/guilds/:guildId/join

POST /api/ai/explain
POST /api/ai/hint
POST /api/ai/quiz
POST /api/ai/recommend
~~~

The exact request and response structures will be defined in the LLD.

### 5.1 HTTP Status Codes

The backend will use appropriate HTTP status codes.

Examples:

- `200 OK`
- `201 Created`
- `400 Bad Request`
- `401 Unauthorized`
- `403 Forbidden`
- `404 Not Found`
- `409 Conflict`
- `500 Internal Server Error`

---

## 6. Database Architecture

ByteArena uses MongoDB and PostgreSQL for different data requirements.

### 6.1 MongoDB

MongoDB will store flexible document-oriented data.

Initial collections include:

- Topics
- Lessons
- Questions
- Quizzes
- Quests
- Bosses
- Achievements

MongoDB is suitable for learning and game content because these entities can contain flexible document structures.

### 6.2 PostgreSQL

PostgreSQL will store relational data where relationships are important.

Initial tables include:

- Users
- Guilds
- GuildMembers
- UserProgress

PostgreSQL will demonstrate:

- Primary keys
- Foreign keys
- Relationships
- SQL JOINs

### 6.3 Database Architecture

~~~text
                     Backend
                    /       \
                   /         \
                  v           v
             MongoDB      PostgreSQL
                |              |
                v              v
          Learning/Game    Users/Guilds
             Content        Relations
~~~

### 6.4 PostgreSQL Relationships

~~~text
Users
  |
  | 1
  |
  | N
  v
GuildMembers
  |
  | N
  |
  | 1
  v
Guilds
~~~

`GuildMembers` connects users with Guilds.

### 6.5 SQL JOIN Usage

SQL JOINs will be used when information from related PostgreSQL tables is required.

For example:

~~~text
Users
  ↓ JOIN
GuildMembers
  ↓ JOIN
Guilds
~~~

### 6.6 Database Access

Only the backend accesses the databases.

~~~text
React
  ↓
REST API
  ↓
Backend Service
  ↓
MongoDB / PostgreSQL
~~~

Database credentials will never be exposed to the frontend.

---

## 7. Authentication and Authorization

ByteArena uses secure token-based authentication.

### 7.1 Authentication Flow

~~~text
Signup / Login
      ↓
Validate Request
      ↓
Find / Create User
      ↓
Verify Password
      ↓
Generate JWT
      ↓
Authenticated Client
~~~

### 7.2 Password Security

Passwords will never be stored as plain text.

The password will be hashed before storage.

~~~text
Plain Password
      ↓
Password Hashing
      ↓
Hashed Password
      ↓
Database
~~~

### 7.3 JWT

JWT will identify authenticated users.

Protected requests will contain valid authentication credentials.

The backend will verify the token before allowing access.

### 7.4 Protected Resources

Authentication will be required for features such as:

- Dashboard
- Learning progress
- Quest completion
- Boss submission
- Kingdom progress
- Profile
- User-specific leaderboard data
- AI requests requiring user context

### 7.5 Authorization

Authentication determines who the user is.

Authorization determines whether the user is allowed to perform an action.

The backend will verify ownership and permissions before modifying protected data.

### 7.6 Security Principles

- Never store plain-text passwords.
- Never expose passwords in responses.
- Keep JWT secrets in environment variables.
- Protect private API endpoints.
- Validate authentication on the server.
- Perform authorization checks on the backend.
- Keep secrets out of Git.
- Return safe error messages.

---

## 8. Learning Architecture

ByteArena provides two initial learning paths:

### Frontend Development

~~~text
HTML
  ↓
CSS
  ↓
JavaScript
  ↓
React
~~~

### DSA

~~~text
Arrays
  ↓
Strings
  ↓
Hashing
  ↓
Two Pointers
  ↓
Sliding Window
  ↓
Linked Lists
  ↓
Stacks
  ↓
Queues
  ↓
Recursion
~~~

The learning system is designed so that additional topics can be added without redesigning the complete architecture.

### 8.1 Learning Content Structure

~~~text
Learning Path
      ↓
Topic
      ↓
Lesson
      ↓
Practice
      ↓
Assessment
      ↓
Progress
~~~

### 8.2 Progress States

~~~text
Not Started
     ↓
In Progress
     ↓
Completed
~~~

The backend stores the user's progress.

The frontend displays:

- Current topic
- Completed topics
- Progress percentage
- Locked topics
- Recommended activity

---

## 9. Gamification and Progression

Gamification connects learning activity with visible progression.

### 9.1 Core Progression

~~~text
Learning Activity
      ↓
Quest
      ↓
XP
      ↓
Level
      ↓
Unlock
      ↓
Boss
      ↓
Reward
      ↓
Kingdom Growth
~~~

### 9.2 XP

XP can be earned through:

- Lessons
- Practice
- Quests
- Assessments
- Boss victories
- Achievements

The backend calculates the official XP value.

### 9.3 Levels

A user's level is derived from accumulated XP.

The backend calculates level progression.

### 9.4 Quests

The system supports:

- Daily quests
- Topic quests
- Milestone quests

Example:

~~~text
Complete JavaScript Lesson     +20 XP
Solve Practice Questions       +50 XP
Complete React Quiz            +30 XP
~~~

Quest completion is verified by the backend.

### 9.5 Quest Completion

~~~text
User Action
    ↓
Backend Validation
    ↓
Check Quest
    ↓
Check Completion
    ↓
Calculate Reward
    ↓
Update Progress
    ↓
Grant XP / Coins
    ↓
Check Achievements / Unlocks
~~~

Duplicate rewards must be prevented.

### 9.6 Streaks

A streak represents consecutive learning activity.

The backend determines streak changes based on activity records.

### 9.7 Achievements

Examples include:

- First Quest
- First Boss Victory
- 10 Quests
- 50 Questions
- 7-Day Streak
- JavaScript Slayer
- React Warrior
- DSA Explorer

Achievement conditions are checked by the backend.

### 9.8 Kingdom

The Kingdom visually represents learning progression.

Example:

~~~text
Training Camp
      ↓
HTML Temple
      ↓
CSS Realm
      ↓
JavaScript Forest
      ↓
React Castle
      ↓
Final Arena
~~~

Regions are unlocked according to learning milestones.

---

## 10. Boss Battle Architecture

Boss Battles are milestone-based assessments.

### 10.1 Boss Flow

~~~text
Complete Learning
      ↓
Complete Practice
      ↓
Boss Unlocked
      ↓
Start Boss
      ↓
Answer Questions
      ↓
Submit
      ↓
Backend Evaluation
      ↓
Pass / Fail
~~~

### 10.2 Boss Structure

A Boss contains:

- Boss identity
- Topic
- Questions
- Passing score
- Reward configuration
- Unlock information

Example:

~~~text
Boss: JS Phantom

Questions: 10
Passing Score: 80%

Reward:
XP
Coins
Achievement
Next Area Unlock
~~~

### 10.3 Boss Evaluation

The backend:

1. Authenticates the user.
2. Validates the Boss.
3. Validates submitted answers.
4. Calculates the score.
5. Determines pass/fail.
6. Updates the attempt.
7. Grants rewards if successful.
8. Unlocks the next area when applicable.

The frontend does not determine the official score.

### 10.4 Boss Failure

If the passing score is not reached:

~~~text
Score Below Requirement
        ↓
Boss Not Defeated
        ↓
Feedback
        ↓
Retry
~~~

Feedback can identify areas that require revision.

### 10.5 Reward Protection

The backend prevents duplicate rewards.

~~~text
Boss Victory
     ↓
Check Previous Reward
     ↓
Already Rewarded → Do Not Grant Again
     ↓
Not Rewarded → Grant Reward
~~~

---

## 11. AI Mentor Architecture

The AI Mentor provides personalized learning assistance.

It can:

- Explain concepts
- Provide hints
- Generate quizzes
- Explain mistakes
- Give examples
- Recommend learning activities

The AI Mentor does not control trusted game state.

### 11.1 AI Architecture

~~~text
React AI Interface
      ↓
Express AI Endpoint
      ↓
AI Service
      ↓
Prompt Construction
      ↓
LLM API
      ↓
Response Validation
      ↓
Structured Response
      ↓
React
~~~

The frontend never directly calls the LLM provider.

### 11.2 Prompt Engineering

Prompts will provide:

- AI role
- User request
- Topic
- Difficulty
- Learning context
- Expected response format

Prompts will be kept separate from UI components.

### 11.3 Structured Outputs

When the application requires machine-readable AI data, responses will follow a defined structure.

Example:

~~~text
{
  "title": "JavaScript Promises Quiz",
  "questions": [
    {
      "question": "...",
      "options": ["A", "B", "C", "D"],
      "correctAnswer": "A",
      "explanation": "...",
      "difficulty": "medium"
    }
  ]
}
~~~

The backend validates structured AI responses before using them.

### 11.4 AI and Game Logic Separation

AI can recommend or explain.

AI cannot directly modify:

- XP
- Coins
- Scores
- Rewards
- Levels
- Boss results
- Kingdom unlocks

Trusted game logic remains deterministic backend logic.

### 11.5 AI Failure Handling

Possible failures include:

- API unavailable
- Timeout
- Rate limit
- Invalid response
- Invalid structured output
- Missing configuration

The backend handles these failures and returns safe responses.

---

## 12. Leaderboard and Guild Architecture

ByteArena includes basic competitive and collaborative features.

### 12.1 Weekly Leaderboard

Users are ranked according to eligible weekly XP.

~~~text
User Activity
      ↓
Validated XP
      ↓
Weekly Calculation
      ↓
Ranking
      ↓
Leaderboard
~~~

Leaderboard information includes:

- Rank
- Username
- Level
- Weekly XP

### 12.2 Guilds

Users can:

- Create a Guild
- Join a Guild
- View members
- View Guild progress
- Contribute toward shared goals

### 12.3 Guild Relationships

~~~text
Users
  |
  v
GuildMembers
  |
  v
Guilds
~~~

PostgreSQL foreign keys maintain these relationships.

### 12.4 Competition Integrity

Users cannot directly submit:

- Fake XP
- Fake rank
- Fake Guild XP
- Fake leaderboard scores

The backend calculates ranking information from validated activity.

---

## 13. Deployment Architecture

ByteArena will be deployed as a web application with separate frontend and backend services.

### 13.1 Production Architecture

~~~text
                         USER
                           |
                           v
                  React Frontend
                           |
                         HTTPS
                           |
                           v
                  Node.js + Express
                     /       |       \
                    /        |        \
                   v         v         v
              MongoDB   PostgreSQL   LLM API
~~~

The deployment providers will be selected based on suitability for the application.

### 13.2 Frontend Deployment

~~~text
Source Code
    ↓
GitHub
    ↓
Production Build
    ↓
Frontend Hosting
~~~

### 13.3 Backend Deployment

~~~text
Backend Source
      ↓
GitHub
      ↓
Dependencies
      ↓
Express Server
      ↓
Backend Hosting
~~~

### 13.4 Environment Variables

Sensitive configuration will be stored through environment variables.

Examples:

~~~text
PORT
MONGODB_URI
DATABASE_URL
JWT_SECRET
LLM_API_KEY
FRONTEND_URL
~~~

`.env` files containing secrets will not be committed to Git.

### 13.5 Production Communication

The frontend communicates with the backend through HTTPS.

The backend communicates with:

- MongoDB
- PostgreSQL
- LLM API

The frontend does not directly access these services.

### 13.6 CORS

Production CORS configuration will allow requests only from approved frontend origins.

---

## 14. Testing and Reliability

Testing will focus on critical functionality and failure cases.

### 14.1 Testing Areas

Important areas include:

- Authentication
- Protected routes
- Learning progress
- Quest completion
- XP calculation
- Boss scoring
- Rewards
- AI Mentor
- Leaderboard
- Database operations

### 14.2 API Testing

API tests will verify:

~~~text
Valid Request
    ↓
Expected Success

Invalid Request
    ↓
Validation Error

Unauthenticated Request
    ↓
401 Unauthorized

Unauthorized Request
    ↓
403 Forbidden

Missing Resource
    ↓
404 Not Found

Unexpected Failure
    ↓
500 Internal Server Error
~~~

### 14.3 Business Logic Testing

Important deterministic logic will be tested, including:

- XP calculation
- Level calculation
- Quest completion
- Duplicate reward prevention
- Boss scoring
- Achievement conditions
- Kingdom unlock conditions

### 14.4 Frontend Reliability

Frontend screens will handle:

- Loading
- Success
- Empty states
- Errors
- Retry

### 14.5 AI Reliability

AI functionality will be tested for:

- Successful responses
- API failures
- Invalid responses
- Invalid structured output
- Timeouts
- Missing configuration

---

## 15. Scalability and Performance

ByteArena is designed with a simple architecture that can evolve as usage increases.

### 15.1 Performance Principles

The application will:

- Fetch only required data
- Avoid unnecessary API requests
- Keep database queries focused
- Reuse frontend components
- Validate requests before expensive operations
- Limit unnecessary AI requests

### 15.2 Database Performance

Database performance will be considered through:

- Efficient queries
- Appropriate filtering
- Efficient sorting
- Query-specific indexes where required
- Avoiding unnecessary data retrieval

### 15.3 AI Performance

AI requests can be slower and more expensive than normal application operations.

Therefore:

- AI will only be called when needed.
- Prompts will contain relevant context.
- Structured responses will be validated.
- Deterministic game calculations will not use AI.

### 15.4 Future Scaling Options

If future requirements justify them, the architecture can introduce:

- Redis caching
- Background jobs
- Rate limiting
- WebSockets
- Queue-based processing
- Horizontal scaling
- CDN
- Additional database optimization

These technologies are not part of the core architecture unless a genuine requirement exists.

---

## 16. UI and Design Architecture

ByteArena is designed as a gaming-focused developer learning platform.

The visual direction combines:

- Duolingo-style progression
- Pokémon-style exploration
- Clash of Clans-style Kingdom growth
- Modern developer-tool aesthetics

### 16.1 Design Style

The interface should feel:

- Dark
- Modern
- Pixel-inspired
- Gaming-focused
- Developer-oriented
- Interactive
- Clean
- Energetic

It should not feel:

- Childish
- Overly cartoonish
- Corporate
- Boring
- Extremely serious

### 16.2 Color System

~~~text
Primary Purple   #7C3AED
Secondary Blue   #3B82F6
XP Gold          #FBBF24
Success Green    #22C55E
Boss HP Red      #EF4444
Background       #0F172A
Text             #F8FAFC
~~~

### 16.3 Main User Experience

The user should feel:

> "I'm progressing through a game while actually learning software development."

The Kingdom, XP, quests, bosses, achievements, and learning content should work together rather than feeling like separate features.

---

## 17. Future Scope

The architecture can support future expansion.

Possible future features include:

### 17.1 Additional Learning Paths

- Backend Development
- Databases
- System Design
- Additional programming languages
- Advanced DSA

### 17.2 Advanced AI

- Personalized long-term learning plans
- Adaptive difficulty
- Streaming responses
- Tool calling
- Multi-step AI workflows
- Advanced AI evaluations

### 17.3 RAG-Based Learning

A future AI Mentor could retrieve information from ByteArena's curated learning content before generating answers.

### 17.4 Real-Time Code Execution

Future versions may include:

- Code editor
- Test cases
- Automatic evaluation
- Execution results
- Time and memory limits

### 17.5 Advanced Guilds

Future features may include:

- Guild quests
- Guild competitions
- Guild achievements
- Guild seasons
- Guild rankings

### 17.6 Social Learning

Possible features include:

- Friends
- Study groups
- Shared challenges
- Friend comparisons
- Collaborative learning

### 17.7 Advanced Kingdom Customization

Users may eventually:

- Build structures
- Customize environments
- Collect decorations
- Display trophies
- Customize avatars
- Unlock rare items
- Visit friends' Kingdoms

### 17.8 Mobile Application

A dedicated mobile application may use the same backend services.

### 17.9 Advanced Infrastructure

As usage grows, the system may introduce:

- Redis
- Background jobs
- WebSockets
- Containerization
- Horizontal scaling
- Monitoring and observability

---

## 18. Success Metrics

ByteArena will measure success through learning progress, consistency, engagement, and progression.

### 18.1 Learning Metrics

- Topics completed
- Lessons completed
- Practice questions solved
- Learning path completion
- Assessment performance
- Boss success rate

### 18.2 Engagement Metrics

- Quest completion rate
- Active learning days
- Current streak
- Longest streak
- Achievements unlocked
- Kingdom regions unlocked

### 18.3 AI Mentor Metrics

- AI Mentor interactions
- AI-generated quizzes
- Hints requested
- Concept explanations
- Recommendations used

### 18.4 Progression Metrics

- XP earned
- User level
- Quests completed
- Bosses defeated
- Achievements earned
- Kingdom regions unlocked

### 18.5 Core Success Criteria

The product should successfully support the complete learning loop:

~~~text
Learn
  ↓
Practice
  ↓
Quest
  ↓
Earn XP
  ↓
Progress
  ↓
Boss
  ↓
Feedback
  ↓
Reward
  ↓
Kingdom Growth
  ↓
Continue Learning
~~~

---

## 19. Project Score Mapping

ByteArena will demonstrate Project Score concepts through genuine implementation.

The goal is not to add technologies simply to increase the number of concepts.

### 19.1 Mandatory Frontend Concepts

| Project Score Concept | ByteArena Implementation |
|---|---|
| React component composition | Reusable learning, quest, boss, dashboard and Kingdom components |
| State management with useState | Forms, quiz state and UI interactions |
| Side effects with useEffect | API data fetching and synchronization |
| Async data fetching from API | React frontend communicating with Express |
| Client-side routing | React Router |
| JavaScript Event Loop | Asynchronous JavaScript operations |
| Promises vs callbacks | Async API and service operations |
| async/await | API and AI requests |
| Closures | JavaScript implementation |
| Hoisting | JavaScript implementation and learning content |

### 19.2 Mandatory Backend and System Design Concepts

| Project Score Concept | ByteArena Implementation |
|---|---|
| Problem modeling | Learning, quests, progression, bosses and rewards |
| System design basics | React, Express, MongoDB, PostgreSQL and LLM integration |
| RESTful endpoint design | Authentication, learning, quest, boss, guild and AI APIs |
| HTTP status codes | API success and error responses |
| Server-side error handling | Central Express error handling |
| Middleware | Authentication, validation and authorization |

### 19.3 Mandatory MongoDB Concepts

| Project Score Concept | ByteArena Implementation |
|---|---|
| Schema modeling | Learning and game-content schemas |
| CRUD operations | Learning content, quests, questions and related documents |

### 19.4 Mandatory PostgreSQL Concepts

| Project Score Concept | ByteArena Implementation |
|---|---|
| Relational schema design with PK/FK | Users, Guilds, GuildMembers and relational progress data |
| SQL JOINs | User, Guild and membership queries |

### 19.5 Mandatory AI Concepts

| Project Score Concept | ByteArena Implementation |
|---|---|
| LLM API integration | AI Mentor service |
| Prompt engineering | Explanation, hint, quiz and recommendation prompts |
| Structured outputs | Structured AI-generated quiz responses |

### 19.6 Mandatory Engineering Practices

| Project Score Concept | ByteArena Implementation |
|---|---|
| Git workflow | Branches, commits, GitHub and controlled changes |
| Environment variables and secrets | Database credentials, JWT secret and LLM API key |

### 19.7 Optional Concepts

Optional concepts may be implemented where they provide genuine engineering value.

Potential examples include:

- Loading and error UI states
- Controlled inputs
- Form validation
- Responsive design
- Frontend deployment
- Request body validation
- Backend deployment
- Embedding vs referencing
- MongoDB aggregation
- MongoDB indexing
- SQL filtering and grouping
- SQL indexing
- Password hashing
- JWT verification
- Role-based authorization
- Input sanitization
- Rate limiting
- Unit testing
- Automated API testing
- Docker
- Redis
- Scheduled jobs
- WebSockets
- Third-party API integration

Advanced concepts such as RAG, multi-agent systems, payment gateways, and server-side rendering will only be introduced when they solve a genuine product requirement.

### 19.8 Viva Preparation

For every implemented Project Score concept, the project documentation should eventually record:

~~~text
Concept
  ↓
Actual Feature
  ↓
File / Component / Route / Schema
  ↓
Why It Was Used
  ↓
How It Works
  ↓
Failure Cases
  ↓
Trade-offs
~~~

A concept should only be claimed when it is genuinely implemented and understood.

---

## 20. Key Engineering Decisions

### 20.1 Backend as Source of Truth

The backend controls:

- XP
- Coins
- Scores
- Rewards
- Levels
- Quest completion
- Boss results
- Kingdom unlocks

This prevents the frontend from directly modifying critical game state.

### 20.2 Separate Frontend and Backend

React handles presentation and user interaction.

Node.js and Express handle application logic and API communication.

### 20.3 MongoDB and PostgreSQL

MongoDB is used for flexible learning and game-content documents.

PostgreSQL is used for strongly related relational data.

The two databases have separate responsibilities.

### 20.4 AI Behind the Backend

The frontend never directly accesses the LLM provider.

~~~text
React
  ↓
Express
  ↓
AI Service
  ↓
LLM API
~~~

This protects credentials and centralizes AI logic.

### 20.5 AI Does Not Control Game State

The AI provides learning assistance.

Deterministic application logic controls game progression.

### 20.6 Business Logic in Services

Backend business logic is separated from routes and controllers.

~~~text
Route
  ↓
Controller
  ↓
Service
  ↓
Database / External Service
~~~

### 20.7 Server-Side Validation

Client-side validation improves user experience.

Server-side validation protects the application.

Important actions such as quest completion and Boss submission are validated on the backend.

### 20.8 Avoid Unnecessary Complexity

ByteArena will prioritize understandable engineering decisions.

Additional technologies will be introduced only when they provide genuine value.

### 20.9 Project Score Driven Development

Project Score concepts will be mapped to real features and actual code.

The project prioritizes:

- Genuine implementation
- Understanding
- Explainability
- Failure handling
- Trade-off awareness

---

## 21. Documentation Structure

The repository will contain:

~~~text
README.md
PRD.md
HLD.md
LLD.md
~~~

### PRD

Defines:

- Product problem
- Users
- Goals
- Features
- Scope
- User journey

### HLD

Defines:

- System architecture
- Major components
- Database architecture
- Integration
- Security
- Deployment
- Engineering decisions

### LLD

Will define:

- Exact database schemas
- API request/response structures
- Component details
- Routes
- Services
- Middleware
- Validation rules
- Detailed business logic
- File-level implementation decisions

---

## 22. Final Architecture Summary

ByteArena combines learning and game progression into one full-stack system.

~~~text
                         USER
                           |
                           v
                    REACT FRONTEND
                           |
                        REST API
                           |
                           v
                  NODE + EXPRESS
                           |
          +----------------+----------------+
          |                |                |
          v                v                v
       MongoDB        PostgreSQL         LLM API
          |                |                |
          +----------------+----------------+
                           |
                           v
                  APPLICATION LOGIC
                           |
        +------------------+------------------+
        |                  |                  |
        v                  v                  v
      Learning          Gamification        AI Mentor
        |                  |                  |
        v                  v                  v
     Practice           XP / Quests       Guidance
        |                  |               Quizzes
        v                  v               Hints
      Boss              Rewards            Feedback
        |                  |
        +------------------+
                 |
                 v
             KINGDOM
                 |
                 v
            PROGRESSION
~~~

ByteArena's architecture is designed around one central principle:

> **The user should feel like they are playing a game, while the system is actually helping them become a better software developer.**

The detailed implementation of this architecture will be defined in the Low-Level Design.