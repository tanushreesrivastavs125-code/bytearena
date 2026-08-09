# ByteArena — Low-Level Design

## 1. Project Structure and Module Responsibilities

ByteArena uses a modular full-stack structure. The frontend, backend, database layer, and external AI service have separate responsibilities.

### 1.1 Root Structure

```text
ByteArena/
├── frontend/
├── backend/
├── docs/
│   ├── PRD.md
│   ├── HLD.md
│   └── LLD.md
├── .gitignore
└── README.md
```

### 1.2 Frontend Structure

```text
frontend/
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── layout/
│   │   ├── learning/
│   │   ├── quests/
│   │   ├── boss/
│   │   ├── kingdom/
│   │   ├── leaderboard/
│   │   ├── guild/
│   │   └── ai/
│   ├── pages/
│   │   ├── Login/
│   │   ├── Signup/
│   │   ├── Dashboard/
│   │   ├── Learning/
│   │   ├── Practice/
│   │   ├── Boss/
│   │   ├── Kingdom/
│   │   ├── Leaderboard/
│   │   ├── Guild/
│   │   └── AIMentor/
│   ├── hooks/
│   ├── services/
│   │   └── api.js
│   ├── context/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── public/
└── package.json
```

### 1.3 Backend Structure

```text
backend/
├── src/
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── learning.routes.js
│   │   ├── practice.routes.js
│   │   ├── quest.routes.js
│   │   ├── boss.routes.js
│   │   ├── kingdom.routes.js
│   │   ├── leaderboard.routes.js
│   │   ├── guild.routes.js
│   │   └── ai.routes.js
│   ├── controllers/
│   ├── services/
│   ├── middleware/
│   ├── models/
│   ├── validators/
│   ├── config/
│   ├── utils/
│   ├── app.js
│   └── server.js
├── package.json
└── .env
```

### 1.4 Module Responsibilities

| Module | Responsibility |
|---|---|
| `components` | Reusable UI and feature components |
| `pages` | Complete application screens |
| `hooks` | Reusable React logic |
| `services` | Frontend API communication |
| `context` | Small shared client-side state |
| `routes` | API endpoint definitions |
| `controllers` | HTTP request/response handling |
| `services` | Business and application logic |
| `middleware` | Authentication, validation and error handling |
| `models` | Database schemas/data access |
| `validators` | Request validation |
| `config` | Database and application configuration |
| `utils` | Reusable backend helpers |

### 1.5 Backend Request Flow

```text
HTTP Request
     ↓
Route
     ↓
Middleware
     ↓
Controller
     ↓
Service
     ↓
Database / LLM API
     ↓
Controller Response
     ↓
React Frontend
```

### 1.6 Responsibility Rules

1. Routes do not contain business logic.
2. Controllers handle HTTP concerns.
3. Services contain important application logic.
4. Database access is kept in the data/model layer.
5. Authentication uses reusable middleware.
6. Request validation happens before business logic.
7. Secrets remain in environment variables.
8. The frontend never accesses databases directly.
9. Critical game values are calculated on the backend.

---

## 2. Database Design

ByteArena uses PostgreSQL and MongoDB for different data requirements.

- MongoDB stores flexible learning and game-content documents.
- PostgreSQL stores relational user, progression and Guild data.
- The backend is the only layer that communicates directly with either database.

### 2.1 MongoDB Collections

Initial collections:

- `topics`
- `lessons`
- `questions`
- `quests`
- `bosses`
- `achievements`

### 2.2 Topics

| Field | Type | Purpose |
|---|---|---|
| `_id` | ObjectId | Topic identifier |
| `title` | String | Topic name |
| `slug` | String | URL-friendly identifier |
| `path` | String | Frontend or DSA |
| `description` | String | Topic description |
| `order` | Number | Topic sequence |
| `prerequisites` | Array | Required topics |
| `isPublished` | Boolean | Availability |

### 2.3 Lessons

| Field | Type | Purpose |
|---|---|---|
| `_id` | ObjectId | Lesson identifier |
| `topicId` | ObjectId | Related topic |
| `title` | String | Lesson title |
| `content` | String | Learning content |
| `order` | Number | Lesson sequence |
| `estimatedMinutes` | Number | Approximate duration |
| `isPublished` | Boolean | Availability |

### 2.4 Questions

| Field | Type | Purpose |
|---|---|---|
| `_id` | ObjectId | Question identifier |
| `topicId` | ObjectId | Related topic |
| `type` | String | Question type |
| `question` | String | Question text |
| `options` | Array | Available options |
| `correctAnswer` | String | Correct answer |
| `explanation` | String | Explanation |
| `difficulty` | String | Easy, medium or hard |

Correct answers are never sent to the client before evaluation.

### 2.5 Quests

| Field | Type | Purpose |
|---|---|---|
| `_id` | ObjectId | Quest identifier |
| `title` | String | Quest name |
| `description` | String | Quest instructions |
| `type` | String | Daily, weekly, topic or milestone |
| `requirement` | Object | Completion condition |
| `xpReward` | Number | XP reward |
| `coinReward` | Number | Coin reward |
| `target` | Number | Required count |
| `isActive` | Boolean | Availability |

Quest completion records are stored in PostgreSQL because they are user-specific.

### 2.6 Bosses

| Field | Type | Purpose |
|---|---|---|
| `_id` | ObjectId | Boss identifier |
| `title` | String | Boss name |
| `topicId` | ObjectId | Related topic |
| `questionIds` | Array | Boss questions |
| `passingScore` | Number | Minimum passing score |
| `xpReward` | Number | XP reward |
| `coinReward` | Number | Coin reward |
| `unlocks` | Object | Next progression unlock |

### 2.7 Achievements

| Field | Type | Purpose |
|---|---|---|
| `_id` | ObjectId | Achievement identifier |
| `name` | String | Achievement name |
| `description` | String | Achievement description |
| `icon` | String | Visual identifier |
| `conditionType` | String | Condition type |
| `conditionValue` | Number | Required value |

### 2.8 PostgreSQL Tables

Initial tables:

- `users`
- `guilds`
- `guild_members`
- `user_progress`
- `quest_completions`
- `boss_attempts`
- `user_achievements`
- `streak_records`

### 2.9 Users

| Field | Type | Constraint | Purpose |
|---|---|---|---|
| `id` | UUID | Primary Key | User identifier |
| `username` | VARCHAR | Unique, Not Null | Display name |
| `email` | VARCHAR | Unique, Not Null | Login email |
| `password_hash` | VARCHAR | Not Null | Hashed password |
| `level` | INTEGER | Not Null | Current level |
| `total_xp` | INTEGER | Not Null | Total XP |
| `coins` | INTEGER | Not Null | Current coins |
| `current_streak` | INTEGER | Not Null | Current streak |
| `longest_streak` | INTEGER | Not Null | Longest streak |
| `created_at` | TIMESTAMP | Not Null | Creation time |
| `updated_at` | TIMESTAMP | Not Null | Last update |

Plain-text passwords are never stored.

### 2.10 Guilds

| Field | Type | Constraint | Purpose |
|---|---|---|---|
| `id` | UUID | Primary Key | Guild identifier |
| `name` | VARCHAR | Unique, Not Null | Guild name |
| `description` | TEXT | Optional | Guild description |
| `owner_id` | UUID | Foreign Key | Guild creator |
| `weekly_xp` | INTEGER | Not Null | Weekly Guild XP |
| `created_at` | TIMESTAMP | Not Null | Creation time |
| `updated_at` | TIMESTAMP | Not Null | Last update |

`owner_id` references `users.id`.

### 2.11 Guild Members

| Field | Type | Constraint | Purpose |
|---|---|---|---|
| `id` | UUID | Primary Key | Membership identifier |
| `guild_id` | UUID | Foreign Key | Guild |
| `user_id` | UUID | Foreign Key | User |
| `joined_at` | TIMESTAMP | Not Null | Join time |
| `role` | VARCHAR | Not Null | Member role |

Foreign keys:

```text
guild_members.guild_id → guilds.id
guild_members.user_id  → users.id
```

A unique constraint on `(guild_id, user_id)` prevents duplicate membership.

### 2.12 User Progress

| Field | Type | Constraint | Purpose |
|---|---|---|---|
| `id` | UUID | Primary Key | Progress identifier |
| `user_id` | UUID | Foreign Key | User |
| `topic_id` | String | Not Null | MongoDB topic identifier |
| `status` | VARCHAR | Not Null | Progress status |
| `progress_percent` | INTEGER | Not Null | Completion percentage |
| `completed_at` | TIMESTAMP | Optional | Completion time |
| `updated_at` | TIMESTAMP | Not Null | Last update |

Unique constraint:

```text
(user_id, topic_id)
```

### 2.13 Quest Completions

| Field | Type | Constraint | Purpose |
|---|---|---|---|
| `id` | UUID | Primary Key | Completion identifier |
| `user_id` | UUID | Foreign Key | User |
| `quest_id` | String | Not Null | MongoDB quest identifier |
| `xp_earned` | INTEGER | Not Null | XP granted |
| `coins_earned` | INTEGER | Not Null | Coins granted |
| `completed_at` | TIMESTAMP | Not Null | Completion time |

This record helps prevent duplicate quest rewards.

### 2.14 Boss Attempts

| Field | Type | Constraint | Purpose |
|---|---|---|---|
| `id` | UUID | Primary Key | Attempt identifier |
| `user_id` | UUID | Foreign Key | User |
| `boss_id` | String | Not Null | MongoDB Boss identifier |
| `score` | INTEGER | Not Null | Score |
| `passed` | BOOLEAN | Not Null | Pass/fail |
| `xp_earned` | INTEGER | Not Null | XP awarded |
| `coins_earned` | INTEGER | Not Null | Coins awarded |
| `attempted_at` | TIMESTAMP | Not Null | Attempt time |

The backend calculates the score.

### 2.15 User Achievements

| Field | Type | Constraint | Purpose |
|---|---|---|---|
| `id` | UUID | Primary Key | Record identifier |
| `user_id` | UUID | Foreign Key | User |
| `achievement_id` | String | Not Null | MongoDB achievement identifier |
| `unlocked_at` | TIMESTAMP | Not Null | Unlock time |

Unique constraint:

```text
(user_id, achievement_id)
```

### 2.16 Streak Records

| Field | Type | Constraint | Purpose |
|---|---|---|---|
| `id` | UUID | Primary Key | Record identifier |
| `user_id` | UUID | Foreign Key | User |
| `activity_date` | DATE | Not Null | Learning date |
| `xp_earned` | INTEGER | Not Null | XP earned that day |

A unique constraint on `(user_id, activity_date)` prevents duplicate daily records.

### 2.17 Main Relationships

```text
users
 ├── guilds.owner_id
 ├── guild_members.user_id
 ├── user_progress.user_id
 ├── quest_completions.user_id
 ├── boss_attempts.user_id
 ├── user_achievements.user_id
 └── streak_records.user_id

guilds
 └── guild_members.guild_id
```

### 2.18 Database Boundary

```text
MongoDB
 ├── Topics
 ├── Lessons
 ├── Questions
 ├── Quests
 ├── Bosses
 └── Achievements

PostgreSQL
 ├── Users
 ├── Progress
 ├── Quest completions
 ├── Boss attempts
 ├── Achievements owned by users
 ├── Streak records
 ├── Guilds
 └── Guild membership
```

Cross-database references use identifiers. The backend resolves them when required.

### 2.19 Indexing

PostgreSQL indexes:

- `users.email`
- `users.username`
- `guild_members.guild_id`
- `guild_members.user_id`
- `user_progress.user_id`
- `quest_completions.user_id`
- `boss_attempts.user_id`
- `streak_records.user_id`

MongoDB indexes:

- `topics.slug`
- `lessons.topicId`
- `questions.topicId`
- `quests.type`
- `bosses.topicId`

Indexes should be based on actual query patterns.

---

## 3. API Contracts

ByteArena uses REST APIs between React and Node.js + Express.

### 3.1 Base Structure

```text
/api
├── /auth
├── /learning
├── /practice
├── /quests
├── /bosses
├── /kingdom
├── /leaderboard
├── /guilds
└── /ai
```

### 3.2 Authentication APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |

### 3.3 Learning APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/learning/paths` | Get learning paths |
| GET | `/api/learning/topics?path=frontend` | Get topics |
| GET | `/api/learning/topics/:topicId` | Get topic |
| POST | `/api/learning/topics/:topicId/progress` | Update progress |

### 3.4 Practice APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/practice/questions?topicId=:id` | Get questions |
| POST | `/api/practice/submit` | Submit answer |

Example:

```json
{
  "questionId": "QUESTION_ID",
  "answer": "Asynchronous operations"
}
```

The backend evaluates the answer.

### 3.5 Quest APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/quests` | Get quests |
| POST | `/api/quests/:questId/complete` | Complete quest |

Completion validates authentication, eligibility, requirements and previous completion.

### 3.6 Boss APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/bosses/:bossId` | Get Boss |
| POST | `/api/bosses/:bossId/submit` | Submit Boss |

### 3.7 Kingdom APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/kingdom` | Get Kingdom state |

### 3.8 Leaderboard APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/leaderboard` | Get weekly leaderboard |

### 3.9 Guild APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/guilds` | List Guilds |
| POST | `/api/guilds` | Create Guild |
| POST | `/api/guilds/:guildId/join` | Join Guild |
| GET | `/api/guilds/:guildId` | Get Guild |

### 3.10 AI APIs

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/ai/explain` | Explain concept |
| POST | `/api/ai/hint` | Give hint |
| POST | `/api/ai/quiz` | Generate quiz |
| POST | `/api/ai/recommend` | Recommend next activity |

All AI requests go through the backend.

### 3.11 Common Response Format

Success:

```json
{
  "success": true,
  "data": {}
}
```

Error:

```json
{
  "success": false,
  "message": "Invalid request data."
}
```

Validation error:

```json
{
  "success": false,
  "message": "Invalid request data.",
  "errors": [
    {
      "field": "email",
      "message": "Valid email is required."
    }
  ]
}
```

### 3.12 HTTP Status Codes

| Status | Usage |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request |
| 401 | Authentication required/invalid |
| 403 | Authenticated but not allowed |
| 404 | Resource not found |
| 409 | Conflict |
| 500 | Unexpected server error |

---

## 4. Authentication and Authorization

ByteArena uses password hashing and JWT-based authentication.

### 4.1 Registration Flow

```text
Signup
  ↓
Validate Input
  ↓
Check Existing User
  ↓
Hash Password
  ↓
Create User
  ↓
Return Success
```

Plain-text passwords are never stored.

### 4.2 Login Flow

```text
Login
  ↓
Validate Input
  ↓
Find User
  ↓
Verify Password
  ↓
Generate JWT
  ↓
Return Token
```

### 4.3 Password Hashing

```text
Plain Password
      ↓
Password Hashing
      ↓
password_hash
      ↓
PostgreSQL users table
```

### 4.4 JWT

The token contains only required identity information.

Example payload:

```json
{
  "userId": "USER_ID"
}
```

The JWT secret is stored in an environment variable.

### 4.5 Authentication Middleware

```text
Request
  ↓
Read Authorization Header
  ↓
Extract JWT
  ↓
Verify JWT
  ↓
Attach User
  ↓
Next Middleware / Controller
```

Protected requests use:

```text
Authorization: Bearer <JWT>
```

### 4.6 Authorization

Authentication identifies the user.

Authorization checks whether the user can perform the requested action.

Examples:

- Resource ownership
- Guild membership
- Action eligibility
- User permissions

Insufficient permission returns `403 Forbidden`.

### 4.7 Resource Ownership

User-specific operations use the authenticated identity:

```text
req.user.id
    ↓
user_id = req.user.id
```

The backend does not trust a client-provided user ID for protected operations.

### 4.8 Logout

```text
Logout
  ↓
Remove authentication token
  ↓
Clear client user state
  ↓
Redirect to Login
```

### 4.9 Authentication Security

1. Never store plain-text passwords.
2. Never return password hashes.
3. Never place passwords in JWTs.
4. Store secrets in environment variables.
5. Verify JWTs on protected routes.
6. Perform authorization on the backend.
7. Use the authenticated user ID.
8. Do not expose internal stack traces.
9. Use appropriate HTTP status codes.

---

## 5. Core Game Logic

The game system connects learning activity with XP, levels, quests, streaks, achievements, Bosses and Kingdom progression.

### 5.1 Learning Progress

The main loop is:

```text
Learn
  ↓
Practice
  ↓
Complete Activity
  ↓
Update Progress
  ↓
Award XP
  ↓
Check Level
  ↓
Check Achievement
  ↓
Check Unlock
```

### 5.2 Topic Progress

A progress record contains:

```text
user_id
topic_id
status
progress_percent
completed_at
updated_at
```

Possible states:

- Not Started
- In Progress
- Completed

Progress must be validated by the backend.

### 5.3 XP Rules

XP can come from:

- Lesson completion
- Practice completion
- Quest completion
- Boss victory
- Achievements
- Milestones

Example configurable rewards:

```text
Lesson       → +20 XP
Practice     → +25 XP
Quest        → +50 XP
Boss Victory → +500 XP
Achievement  → +100 XP
```

The client cannot choose the XP value.

### 5.4 Preventing Duplicate Rewards

The backend checks whether an activity has already generated its reward.

Examples:

- A completed lesson does not repeatedly award completion XP.
- A completed quest does not award the same reward twice.
- An achievement is unlocked only once.
- Boss rewards follow the defined Boss rules.

### 5.5 Level Calculation

Example thresholds:

```text
Level 1 → Starting level
Level 2 → 100 XP
Level 3 → 250 XP
Level 4 → 450 XP
Level 5 → 700 XP
```

The thresholds remain in one central progression configuration/service.

After XP changes:

```text
Current XP
    ↓
Calculate Level
    ↓
Compare Existing Level
    ↓
Update Level if Required
```

### 5.6 Quest Logic

Quest types include:

- Daily
- Weekly
- Topic
- Milestone

Quest completion flow:

```text
User completes requirement
        ↓
POST /api/quests/:questId/complete
        ↓
Authenticate
        ↓
Validate Quest
        ↓
Check Requirement
        ↓
Check Previous Completion
        ↓
Award XP / Coins
        ↓
Update User
        ↓
Check Achievements
```

The backend calculates rewards.

### 5.7 Streak Logic

A streak represents consecutive active learning days.

The system records the user's learning activity date.

Basic logic:

```text
Activity today
    ↓
Check previous activity date
    ↓
Previous day?
   /    \
 Yes     No
  |       |
  ↓       ↓
Increase  Reset / Start
streak    streak
```

A user can have only one streak record per date.

The backend updates:

- `current_streak`
- `longest_streak`

The exact activity that counts toward a streak is defined by the application rules, such as completing at least one eligible learning activity.

### 5.8 Achievement Logic

Achievements are checked after important events.

Example:

```text
Event
  ↓
Check Achievement Conditions
  ↓
Condition Met?
  ↓
Check Already Unlocked
  ↓
Create User Achievement
  ↓
Award Achievement Reward
```

Example achievements:

- First Quest
- First Boss Victory
- 10 Quests
- 50 Questions
- 7-Day Streak
- 30-Day Streak
- JavaScript Slayer
- React Warrior
- DSA Explorer

### 5.9 Boss Battle Logic

Boss submission:

```text
Submit Answers
      ↓
Authenticate
      ↓
Validate Boss
      ↓
Validate Question IDs
      ↓
Evaluate Answers
      ↓
Calculate Score
      ↓
Pass / Fail
      ↓
Store Attempt
      ↓
Award Reward if Eligible
      ↓
Update Progress
      ↓
Unlock Region if Passed
```

The backend stores correct answers and calculates the final score.

Example result:

```json
{
  "score": 90,
  "passed": true,
  "xpEarned": 500,
  "coinsEarned": 100,
  "unlocked": "REACT_CASTLE"
}
```

### 5.10 Kingdom Unlocking

Kingdom regions represent learning progression.

Example:

```text
Training Camp
      ↓
HTML Temple
      ↓
CSS Realm
      ↓
JavaScript Forest
      ↓
React Castle
```

A region is unlocked only when its backend-defined requirements are satisfied.

The frontend displays the state but does not decide whether a region is unlocked.

### 5.11 Recommended Next Activity

Initial recommendation rules:

```text
Current topic incomplete
    → Continue topic

Prerequisite incomplete
    → Recommend prerequisite

Next topic unlocked
    → Recommend next topic

Boss available
    → Recommend Boss

Otherwise
    → Recommend practice/revision
```

AI may improve recommendations later, but core progression remains deterministic.

---

## 6. AI Mentor

The AI Mentor assists learning without controlling critical game state.

### 6.1 Responsibilities

The AI Mentor can:

- Explain concepts
- Give hints
- Generate quizzes
- Explain mistakes
- Provide examples
- Recommend learning activities
- Identify possible weak areas

### 6.2 AI Request Flow

```text
User
  ↓
React AI Interface
  ↓
POST /api/ai/...
  ↓
Authentication
  ↓
Validate Input
  ↓
Build Prompt
  ↓
LLM API
  ↓
Validate Output
  ↓
Return Response
  ↓
React UI
```

The frontend never receives or stores the LLM API key.

### 6.3 Explain Concept

Request:

```json
{
  "topic": "JavaScript closures",
  "question": "Explain closures simply"
}
```

The backend sends a structured prompt to the LLM.

The response is returned as learning assistance.

### 6.4 Hint Generation

Request:

```json
{
  "question": "How can I solve this two-sum problem?",
  "userAttempt": "I tried nested loops."
}
```

The AI should provide a hint or direction rather than unnecessarily revealing the full solution.

### 6.5 Quiz Generation

Request:

```json
{
  "topic": "JavaScript Promises",
  "difficulty": "medium",
  "numberOfQuestions": 5
}
```

The backend validates the generated structure before returning it.

Expected structure:

```text
Quiz
 ├── question
 ├── options
 ├── correctAnswer
 ├── explanation
 └── difficulty
```

### 6.6 Recommendation

The AI can use learning context such as:

- Current topic
- Completed topics
- Weak topics
- Recent practice results

Example:

```json
{
  "currentTopic": "React",
  "weakTopics": ["JavaScript Promises"],
  "completedTopics": ["HTML", "CSS", "JavaScript Basics"]
}
```

The recommendation is advisory.

### 6.7 AI Safety and Reliability Rules

1. API keys remain on the backend.
2. User input is validated before sending requests.
3. AI output is validated before use.
4. AI cannot directly change XP.
5. AI cannot directly change scores.
6. AI cannot directly unlock regions.
7. AI cannot directly grant rewards.
8. AI failures should return a controlled application error.
9. The core learning system must work without the AI.

---

## 7. Frontend Component and State Design

The frontend uses React functional components and hooks.

### 7.1 Main Pages

| Page | Main Responsibility |
|---|---|
| Login | User authentication |
| Signup | User registration |
| Dashboard | Overall learning/game summary |
| Learning | Learning path and topic navigation |
| Practice | Practice questions |
| Boss | Boss Battle |
| Kingdom | Visual progression |
| Leaderboard | Weekly ranking |
| Guild | Guild management |
| AIMentor | AI learning assistance |

### 7.2 Reusable Components

Examples:

- `Navbar`
- `Sidebar`
- `Button`
- `Card`
- `ProgressBar`
- `XPDisplay`
- `QuestCard`
- `TopicCard`
- `QuestionCard`
- `BossCard`
- `AchievementCard`
- `KingdomRegion`
- `LeaderboardTable`
- `GuildCard`
- `AIChat`

Components should remain focused and reusable.

### 7.3 React State

Local state uses `useState` for UI-specific values.

Examples:

- Selected question
- Form fields
- Modal visibility
- Loading state
- Quiz answer
- AI input

`useEffect` is used for side effects such as loading API data.

Example flow:

```text
Page Mount
    ↓
useEffect
    ↓
API Service
    ↓
Backend
    ↓
Response
    ↓
setState
    ↓
Render Updated UI
```

### 7.4 Client Routing

React Router can be used for page navigation.

Protected pages include:

- Dashboard
- Learning
- Practice
- Boss
- Kingdom
- Leaderboard
- Guild
- AIMentor

Unauthenticated users are redirected to Login.

### 7.5 API Service

Frontend API calls are centralized in:

```text
src/services/api.js
```

The service handles:

- Base API configuration
- Authentication headers
- GET requests
- POST requests
- Error handling

Components should not contain repeated API configuration code.

### 7.6 Loading and Error States

API-driven components should handle:

```text
Loading
Success
Empty
Error
```

Example:

```text
Loading → show loading state
Success → show content
Empty   → show empty state
Error   → show user-friendly message
```

### 7.7 Frontend Security Boundary

The frontend may hide buttons or pages based on state, but this is only a UI concern.

The backend remains responsible for:

- Authentication
- Authorization
- XP
- Rewards
- Scores
- Progress
- Unlocks

---

## 8. Error Handling, Validation and Security

### 8.1 Request Validation

Incoming data is validated before business logic.

Validation includes:

- Required fields
- Data types
- String length
- Allowed values
- IDs
- Numeric ranges
- Authentication state

### 8.2 Global Error Handling

Backend errors should flow through a common error-handling middleware.

```text
Controller / Service Error
          ↓
Error Middleware
          ↓
Log Internal Error
          ↓
Create Safe Response
          ↓
Send HTTP Response
```

Internal stack traces are not sent to users.

### 8.3 Common Error Cases

| Situation | Status |
|---|---|
| Invalid input | 400 |
| Not authenticated | 401 |
| Not authorized | 403 |
| Resource missing | 404 |
| Duplicate resource | 409 |
| Unexpected server error | 500 |

### 8.4 Environment Variables

Secrets and configuration values remain outside source code.

Examples:

```text
DATABASE_URL=
MONGODB_URI=
JWT_SECRET=
LLM_API_KEY=
PORT=
```

`.env` must be included in `.gitignore`.

### 8.5 Critical Game Data Protection

The following values are backend-controlled:

- XP
- Coins
- Level
- Scores
- Rewards
- Achievements
- Streaks
- Topic progress
- Boss completion
- Kingdom unlocks
- Guild permissions

The frontend can request an action, but cannot directly set these values.

### 8.6 Database Security

1. Database credentials are stored in environment variables.
2. Password hashes are stored instead of plain passwords.
3. Database access is restricted to the backend.
4. Input is validated before database operations.
5. SQL queries should use parameterized values/ORM mechanisms.
6. MongoDB queries should validate identifiers and expected input types.

### 8.7 AI Security

1. LLM credentials remain server-side.
2. User input is validated.
3. AI output is treated as untrusted data.
4. AI output is validated before structured data is used.
5. AI cannot directly execute game-state changes.

---

## 9. Project Score and Engineering Concept Mapping

ByteArena will demonstrate the required engineering concepts through genuine application features rather than adding unrelated technologies.

### 9.1 React

| Concept | ByteArena Usage |
|---|---|
| Components | Learning, Quest, Boss and Kingdom UI |
| Props | Passing topic/question/reward data |
| `useState` | Forms, quiz answers, UI state |
| `useEffect` | API data fetching and side effects |
| Routing | Application page navigation |
| API fetching | Frontend service layer |

### 9.2 JavaScript Concepts

| Concept | ByteArena Usage |
|---|---|
| Promises | API calls and asynchronous operations |
| `async/await` | Backend and frontend async logic |
| Event Loop | Understanding asynchronous request handling |
| Callbacks | Array operations and asynchronous patterns |
| Closures | Reusable hooks/helpers and scope examples |
| Hoisting | JavaScript fundamentals and viva explanation |

These concepts should be understood and explainable during the viva, not artificially inserted into the project.

### 9.3 Backend and REST

| Concept | ByteArena Usage |
|---|---|
| Node.js | Backend runtime |
| Express | REST API server |
| Routes | Resource-based endpoints |
| Controllers | Request/response handling |
| Services | Business logic |
| Middleware | Authentication, validation and errors |
| HTTP methods | GET, POST and other required operations |
| HTTP status codes | 200, 201, 400, 401, 403, 404, 409, 500 |

### 9.4 Authentication

| Concept | ByteArena Usage |
|---|---|
| Password hashing | Secure registration |
| JWT | Stateless authentication |
| Protected routes | Private application features |
| Authorization | Resource and action checks |
| Environment variables | JWT secret and credentials |

### 9.5 MongoDB

MongoDB demonstrates:

- Document modeling
- CRUD operations
- Schema design
- Topic/content relationships
- Querying by topic
- Indexing

Primary use:

```text
Topics
Lessons
Questions
Quests
Bosses
Achievements
```

### 9.6 PostgreSQL

PostgreSQL demonstrates:

- Relational schema design
- Primary keys
- Foreign keys
- Constraints
- CRUD operations
- SQL JOINs
- Transactions where appropriate
- Indexes

Practical JOIN example:

```text
users
   ↓
guild_members
   ↓
guilds
```

This can be used to display Guild members and their user information.

### 9.7 LLM Integration

The AI Mentor demonstrates:

- LLM API integration
- Prompt construction
- Structured responses
- Input validation
- Output validation
- AI-assisted learning

The LLM remains an assistant and does not control core application state.

### 9.8 Git and GitHub Workflow

Development should use a clear Git workflow.

Example:

```text
main
  ↓
feature branch
  ↓
Implement Feature
  ↓
Test
  ↓
Commit
  ↓
Pull Request
  ↓
Review
  ↓
Merge
```

Commit messages should describe the implemented change.

### 9.9 Environment and Deployment

Production configuration should use environment variables for:

- Database URLs
- JWT secret
- LLM API key
- Server configuration

The repository should not contain production secrets.

### 9.10 Viva Readiness

For every major feature, the developer should be able to explain:

1. Why the feature exists.
2. Which component handles it.
3. Which API is used.
4. Which database stores the data.
5. Why the selected database is appropriate.
6. How authentication is applied.
7. How errors are handled.
8. How the frontend and backend communicate.
9. What happens when something fails.
10. Which engineering concept is demonstrated.

---

## 10. End-to-End Feature Flows

This section summarizes the most important implementation flows without repeating the detailed API definitions.

### 10.1 User Registration

```text
Signup Form
   ↓
POST /api/auth/register
   ↓
Validate
   ↓
Check Existing User
   ↓
Hash Password
   ↓
Insert User
   ↓
Response
```

### 10.2 Login

```text
Login Form
   ↓
POST /api/auth/login
   ↓
Validate Credentials
   ↓
Verify Password
   ↓
Generate JWT
   ↓
Return Token
   ↓
Open Dashboard
```

### 10.3 Learning Activity

```text
Open Topic
   ↓
Load Lesson
   ↓
Practice
   ↓
Submit
   ↓
Backend Evaluation
   ↓
Update Progress
   ↓
Award XP
   ↓
Check Level / Achievement
   ↓
Update Dashboard
```

### 10.4 Quest

```text
Complete Requirement
   ↓
Complete Quest
   ↓
Backend Validation
   ↓
Award XP + Coins
   ↓
Record Completion
   ↓
Check Achievement
```

### 10.5 Boss

```text
Open Boss
   ↓
Check Unlock
   ↓
Submit Answers
   ↓
Backend Evaluation
   ↓
Calculate Score
   ↓
Pass / Fail
   ↓
Store Attempt
   ↓
Reward
   ↓
Unlock Region
```

### 10.6 AI Mentor

```text
User Question
   ↓
React AI Interface
   ↓
Backend API
   ↓
Validate Input
   ↓
Build Prompt
   ↓
LLM API
   ↓
Validate Output
   ↓
Display Guidance
```

### 10.7 Overall System Flow

```text
User
  ↓
React Frontend
  ↓
REST API
  ↓
Authentication / Validation
  ↓
Controller
  ↓
Service Layer
  ├── MongoDB
  ├── PostgreSQL
  └── LLM API
  ↓
Response
  ↓
Frontend State Update
  ↓
Updated Learning / Game Experience
```

---

## 11. Implementation Rules

The following rules guide the actual implementation.

1. Build the smallest working version of each feature first.
2. Keep business logic out of React components and Express routes.
3. Keep important state changes backend-controlled.
4. Validate all client input.
5. Do not expose database credentials or LLM API keys.
6. Avoid adding technologies without a genuine requirement.
7. Prefer simple solutions that can be explained clearly.
8. Keep MongoDB and PostgreSQL responsibilities distinct.
9. Use transactions where multiple related relational updates must remain consistent.
10. Test authentication, rewards and progression carefully because they affect user state.
11. Keep API responses consistent.
12. Handle loading, empty and error states in the frontend.
13. Document important engineering decisions.
14. Keep the implementation aligned with the PRD and HLD.
15. Do not implement future-scope technologies unless the project genuinely requires them.