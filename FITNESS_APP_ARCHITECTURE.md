# Smart Fitness Companion Web App - Technical Architecture

## Software Engineer Deliverable

---

## 1. Full-Stack Architecture Overview

### Technology Stack
- **Frontend**: React 18 + Vite + Tailwind CSS 4 + React Router 7
- **Backend**: Node.js (v22) + Express.js 4 + MongoDB (Mongoose 7)
- **Authentication**: JWT-based authentication with bcryptjs
- **Charts**: Recharts 2.10 for data visualization
- **AI Integration**: REST API endpoints for ML model inference

### System Architecture

```
┌─────────────────────┐
│   React Frontend    │
│   (Port 5173)       │
│                     │
│  - Activity Logger  │
│  - Dashboard        │
│  - AI Coach UI      │
│  - Nutrition Track  │
└──────────┬──────────┘
           │ HTTP/REST
           │ (JWT Auth)
           ▼
┌─────────────────────┐
│   Express Backend   │
│   (Port 5000)       │
│                     │
│  - Auth Middleware  │
│  - Activity Routes  │
│  - AI Routes        │
│  - Workout Routes   │
└──────────┬──────────┘
           │
           ├──────────────┐
           ▼              ▼
┌──────────────┐   ┌─────────────┐
│   MongoDB    │   │ AI Service  │
│   Database   │   │ (ML Model)  │
└──────────────┘   └─────────────┘
```

---

## 2. Database Schema Design

### Collections

#### **Users Collection**
```javascript
{
  _id: ObjectId,
  email: String (unique, required),
  password: String (hashed with bcrypt),
  profile: {
    name: String,
    age: Number,
    gender: String (enum: male, female, other),
    height: Number, // cm
    weight: Number, // kg
    fitnessLevel: String (enum: beginner, intermediate, advanced)
  },
  goals: [String], // weight_loss, muscle_gain, endurance, flexibility
  preferences: {
    workoutDays: [String], // monday, tuesday, etc.
    workoutDuration: Number, // preferred minutes
    notifications: Boolean
  },
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**: 
- `email` (unique)
- `createdAt`

---

#### **Activities Collection**
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User, indexed),
  type: String (enum: running, cycling, swimming, walking, gym, yoga, hiit, sports, other),
  duration: Number (minutes, required, min: 1),
  calories: Number (required, min: 0),
  distance: Number (km, default: 0),
  heartRate: Number (bpm, min: 40, max: 220),
  notes: String (maxLength: 500),
  date: Date (required, indexed),
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**:
- `userId + date` (compound, for efficient date-range queries)
- `userId + type` (compound, for filtering by activity type)

**Virtual Fields**:
- `intensity` (computed from heartRate: low < 100, moderate < 140, high >= 140)

---

#### **Workouts Collection**
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  name: String (required),
  description: String,
  exercises: [{
    name: String (required),
    sets: Number,
    reps: Number,
    weight: Number, // kg
    restTime: Number, // seconds
    notes: String
  }],
  targetMuscleGroups: [String], // chest, back, legs, arms, core, shoulders
  difficulty: String (enum: beginner, intermediate, advanced),
  estimatedDuration: Number, // minutes
  aiGenerated: Boolean (default: false),
  completedAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**:
- `userId + completedAt`
- `userId + aiGenerated`

---

#### **Nutrition Collection**
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  date: Date (required, indexed),
  meals: [{
    type: String (enum: breakfast, lunch, dinner, snack),
    time: Date,
    items: [{
      name: String,
      calories: Number,
      protein: Number, // grams
      carbs: Number, // grams
      fats: Number, // grams
      servingSize: String
    }]
  }],
  totalCalories: Number,
  totalProtein: Number,
  totalCarbs: Number,
  totalFats: Number,
  waterIntake: Number, // ml
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes**:
- `userId + date` (compound, unique)

---

#### **AI Insights Collection**
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  type: String (enum: workout_recommendation, nutrition_advice, progress_insight, goal_adjustment),
  content: String,
  data: Mixed, // Flexible field for AI-specific data
  confidence: Number (0-1),
  applied: Boolean (default: false),
  createdAt: Date
}
```

---

## 3. API Endpoints

### Authentication Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| GET | `/api/auth/me` | Get current user profile | Yes |
| PUT | `/api/auth/profile` | Update user profile | Yes |

**Request/Response Examples**:

```javascript
// POST /api/auth/register
Request: {
  email: "user@example.com",
  password: "securePassword123",
  profile: {
    name: "John Doe",
    age: 28,
    gender: "male",
    height: 175,
    weight: 75,
    fitnessLevel: "intermediate"
  }
}

Response: {
  success: true,
  token: "jwt_token_here",
  user: { /* user object */ }
}
```

---

### Activity Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/activities` | Log new activity | Yes |
| GET | `/api/activities` | Get user activities (with filters) | Yes |
| GET | `/api/activities/stats` | Get activity statistics | Yes |
| GET | `/api/activities/:id` | Get single activity | Yes |
| PUT | `/api/activities/:id` | Update activity | Yes |
| DELETE | `/api/activities/:id` | Delete activity | Yes |

**Query Parameters for GET /api/activities**:
- `startDate` (ISO date string)
- `endDate` (ISO date string)
- `type` (activity type)
- `limit` (default: 50)

**Example**:
```javascript
// POST /api/activities
Request: {
  type: "running",
  duration: 45,
  distance: 7.5,
  heartRate: 145,
  notes: "Morning run, felt great!"
}

Response: {
  success: true,
  data: {
    _id: "...",
    userId: "...",
    type: "running",
    duration: 45,
    calories: 520, // auto-calculated
    distance: 7.5,
    heartRate: 145,
    date: "2025-11-10T08:30:00Z"
  }
}
```

---

### Workout Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/workouts` | Create workout | Yes |
| GET | `/api/workouts` | Get user workouts | Yes |
| GET | `/api/workouts/recommended` | Get AI-recommended workouts | Yes |
| GET | `/api/workouts/:id` | Get single workout | Yes |
| PUT | `/api/workouts/:id` | Update workout | Yes |
| PUT | `/api/workouts/:id/complete` | Mark workout complete | Yes |
| DELETE | `/api/workouts/:id` | Delete workout | Yes |

---

### Nutrition Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/nutrition` | Log meal/nutrition | Yes |
| GET | `/api/nutrition/daily` | Get daily nutrition | Yes |
| GET | `/api/nutrition/trends` | Get nutrition trends | Yes |
| PUT | `/api/nutrition/:id` | Update nutrition entry | Yes |
| DELETE | `/api/nutrition/:id` | Delete nutrition entry | Yes |

---

### AI Coach Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/ai/workout-plan` | Generate personalized workout plan | Yes |
| POST | `/api/ai/nutrition-advice` | Get nutrition recommendations | Yes |
| GET | `/api/ai/insights` | Get AI-powered insights | Yes |
| POST | `/api/ai/analyze-progress` | Analyze user progress | Yes |

**Example**:
```javascript
// POST /api/ai/workout-plan
Request: {
  goal: "muscle_gain",
  daysPerWeek: 4,
  duration: 60,
  equipment: ["dumbbells", "barbell", "bench"]
}

Response: {
  success: true,
  plan: {
    name: "4-Day Muscle Building Split",
    weeks: 8,
    workouts: [
      {
        day: "Monday",
        name: "Upper Body Push",
        exercises: [/* ... */]
      },
      // ...
    ]
  }
}
```

---

## 4. Frontend Component Structure

```
frontend/src/
├── components/
│   ├── common/
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── Input.jsx
│   │   ├── Modal.jsx
│   │   └── Spinner.jsx
│   │
│   ├── layout/
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   └── Footer.jsx
│   │
│   ├── dashboard/
│   │   ├── ActivityChart.jsx ✅ (Implemented)
│   │   ├── CalorieTracker.jsx
│   │   ├── WorkoutCard.jsx
│   │   ├── ProgressRing.jsx
│   │   └── QuickStats.jsx
│   │
│   ├── activity/
│   │   ├── ActivityLogger.jsx ✅ (Implemented)
│   │   ├── ActivityList.jsx
│   │   ├── ActivityCard.jsx
│   │   └── ActivityFilters.jsx
│   │
│   ├── workout/
│   │   ├── WorkoutBuilder.jsx
│   │   ├── ExerciseSelector.jsx
│   │   ├── WorkoutTimer.jsx
│   │   └── WorkoutHistory.jsx
│   │
│   ├── nutrition/
│   │   ├── MealLogger.jsx
│   │   ├── FoodSearch.jsx
│   │   ├── NutritionChart.jsx
│   │   └── WaterTracker.jsx
│   │
│   └── ai/
│       ├── AICoach.jsx
│       ├── WorkoutRecommendations.jsx
│       ├── NutritionAdvice.jsx
│       └── ProgressInsights.jsx
│
├── pages/
│   ├── Dashboard.jsx
│   ├── Activities.jsx
│   ├── Workouts.jsx
│   ├── Nutrition.jsx
│   ├── AICoach.jsx
│   ├── Profile.jsx
│   ├── Login.jsx
│   └── Register.jsx
│
├── context/
│   ├── AuthContext.jsx
│   ├── FitnessContext.jsx
│   └── ThemeContext.jsx
│
├── hooks/
│   ├── useActivities.js
│   ├── useWorkouts.js
│   ├── useNutrition.js
│   ├── useAuth.js
│   └── useAI.js
│
├── utils/
│   ├── api.js
│   ├── calculations.js
│   ├── formatters.js
│   └── validators.js
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## 5. Key Features Implementation

### ✅ Feature 1: Activity Tracker (Implemented)

**Backend**: `/backend/routes/activities.js` + `/backend/models/Activity.js`

**Frontend**: 
- `/frontend/src/components/activity/ActivityLogger.jsx`
- `/frontend/src/components/dashboard/ActivityChart.jsx`

**Functionality**:
- Log activities with type, duration, distance, heart rate
- Auto-calculate calories based on MET values
- View activity statistics (total, averages, breakdowns)
- Visualize trends with line and bar charts
- Filter activities by date range and type

**Calorie Calculation Formula**:
```javascript
Calories = MET × weight(kg) × duration(hours)

MET Values:
- Running: 9.8
- Cycling: 7.5
- Swimming: 8.0
- Walking: 3.8
- Gym: 6.0
- Yoga: 2.5
- HIIT: 10.0
```

---

### Feature 2: AI Workout Recommender (To Implement)

**Algorithm Approach**:
1. **Input Data**: User profile (fitness level, goals, equipment), activity history, workout completion rate
2. **Model**: Collaborative filtering + rule-based system
3. **Output**: Personalized workout plan with exercises, sets, reps

**Implementation Steps**:
```javascript
// Pseudo-code
function generateWorkoutPlan(user, preferences) {
  // 1. Analyze user's fitness level and goals
  const fitnessProfile = analyzeFitnessLevel(user);
  
  // 2. Select appropriate exercises from database
  const exercises = selectExercises(
    fitnessProfile,
    preferences.equipment,
    preferences.targetMuscles
  );
  
  // 3. Structure workout split
  const split = createWorkoutSplit(
    preferences.daysPerWeek,
    preferences.duration
  );
  
  // 4. Assign exercises to days with progressive overload
  const plan = assignExercisesToDays(exercises, split);
  
  return plan;
}
```

---

### Feature 3: Nutrition Tracking

**Key Components**:
- Meal logger with food search (integrate with nutrition API)
- Macro tracking (protein, carbs, fats)
- Calorie goal calculation based on TDEE
- Water intake tracker
- Daily/weekly nutrition trends

**TDEE Calculation**:
```javascript
// Basal Metabolic Rate (BMR) - Mifflin-St Jeor Equation
BMR_male = 10 × weight(kg) + 6.25 × height(cm) - 5 × age + 5
BMR_female = 10 × weight(kg) + 6.25 × height(cm) - 5 × age - 161

// Total Daily Energy Expenditure
TDEE = BMR × activity_factor

Activity Factors:
- Sedentary: 1.2
- Light: 1.375
- Moderate: 1.55
- Active: 1.725
- Very Active: 1.9
```

---

## 6. Authentication Flow

```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │
       │ 1. POST /api/auth/register or /api/auth/login
       │    { email, password }
       ▼
┌─────────────────┐
│  Auth Route     │
│  - Validate     │
│  - Hash pwd     │
│  - Create user  │
└──────┬──────────┘
       │
       │ 2. Generate JWT token
       │    jwt.sign({ userId, email }, SECRET, { expiresIn: '7d' })
       ▼
┌─────────────────┐
│  Return Token   │
│  { token, user }│
└──────┬──────────┘
       │
       │ 3. Store token in localStorage
       ▼
┌─────────────────┐
│  Subsequent     │
│  Requests       │
│  Header:        │
│  Authorization: │
│  Bearer <token> │
└──────┬──────────┘
       │
       │ 4. Verify token in protect middleware
       ▼
┌─────────────────┐
│  Protected      │
│  Route Access   │
└─────────────────┘
```

**Middleware Implementation**:
```javascript
// /backend/middleware/auth.js
export const protect = async (req, res, next) => {
  let token;
  
  if (req.headers.authorization?.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  
  if (!token) {
    return res.status(401).json({ message: 'Not authorized' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.userId).select('-password');
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token invalid' });
  }
};
```

---

## 7. Error Handling Strategy

**Backend Error Handler**:
```javascript
// /backend/middleware/errorHandler.js
export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  
  // Mongoose validation error
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      message: 'Validation Error',
      errors: Object.values(err.errors).map(e => e.message)
    });
  }
  
  // Mongoose duplicate key error
  if (err.code === 11000) {
    return res.status(400).json({
      message: 'Duplicate field value entered'
    });
  }
  
  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ message: 'Invalid token' });
  }
  
  // Default error
  res.status(err.statusCode || 500).json({
    message: err.message || 'Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};
```

---

## 8. Performance Optimizations

### Database Indexing
- Compound indexes on frequently queried fields (`userId + date`)
- Index on foreign keys for efficient joins

### API Response Optimization
- Pagination for list endpoints (default limit: 50)
- Field selection to reduce payload size
- Caching for frequently accessed data (Redis in production)

### Frontend Optimization
- React.memo for expensive components
- useMemo/useCallback for computed values
- Lazy loading for routes
- Debouncing for search inputs

---

## 9. Security Best Practices

✅ **Implemented**:
- Password hashing with bcryptjs (10 salt rounds)
- JWT authentication with expiration
- CORS configuration
- Input validation and sanitization
- Protected routes with auth middleware

🔜 **To Implement**:
- Rate limiting (express-rate-limit)
- Helmet.js for security headers
- Input sanitization (express-mongo-sanitize)
- HTTPS in production
- Environment variable validation

---

## 10. Testing Strategy

### Backend Testing
```javascript
// Example: Activity route tests
describe('POST /api/activities', () => {
  it('should create activity with valid data', async () => {
    const res = await request(app)
      .post('/api/activities')
      .set('Authorization', `Bearer ${token}`)
      .send({
        type: 'running',
        duration: 30,
        distance: 5
      });
    
    expect(res.status).toBe(201);
    expect(res.body.data.type).toBe('running');
  });
  
  it('should reject activity without duration', async () => {
    const res = await request(app)
      .post('/api/activities')
      .set('Authorization', `Bearer ${token}`)
      .send({ type: 'running' });
    
    expect(res.status).toBe(400);
  });
});
```

### Frontend Testing
- Component tests with React Testing Library
- Integration tests for user flows
- E2E tests with Playwright

---

## 11. Deployment Architecture

```
┌─────────────────────────────────────┐
│         Vercel (Frontend)           │
│  - React app (static build)         │
│  - CDN distribution                 │
│  - Automatic HTTPS                  │
└────────────┬────────────────────────┘
             │
             │ API Calls
             ▼
┌─────────────────────────────────────┐
│      Backend (Node.js)              │
│  - Deployed on Railway/Render       │
│  - Environment variables            │
│  - Auto-scaling                     │
└────────────┬────────────────────────┘
             │
             ▼
┌─────────────────────────────────────┐
│      MongoDB Atlas                  │
│  - Managed database                 │
│  - Automatic backups                │
│  - Replica sets                     │
└─────────────────────────────────────┘
```

---

## 12. Environment Variables

### Backend (.env)
```bash
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fitness-app
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173

# Optional: AI Service
AI_SERVICE_URL=http://localhost:8000
AI_API_KEY=your_ai_api_key
```

### Frontend (.env)
```bash
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Smart Fitness Companion
```

---

## 13. Getting Started

### Prerequisites
- Node.js 22+
- MongoDB 7+
- npm or yarn

### Installation

```bash
# Clone repository
git clone <repo-url>
cd vercel/sandbox

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Running the Application

```bash
# Terminal 1: Start MongoDB (if local)
mongod

# Terminal 2: Start backend
cd backend
npm run dev

# Terminal 3: Start frontend
cd frontend
npm run dev
```

### Access
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api
- Health Check: http://localhost:5000/api/health

---

## 14. Future Enhancements

### Phase 2 Features
- [ ] Social features (friend challenges, leaderboards)
- [ ] Wearable device integration (Fitbit, Apple Watch)
- [ ] Video exercise library
- [ ] Real-time workout tracking
- [ ] Push notifications
- [ ] Offline mode with sync

### Phase 3 Features
- [ ] Advanced AI coach with NLP
- [ ] Meal planning with recipes
- [ ] Integration with nutrition APIs
- [ ] Progress photos with AI analysis
- [ ] Community forums
- [ ] Premium subscription features

---

## 15. Technical Metrics & KPIs

### Performance Targets
- API response time: < 200ms (p95)
- Frontend load time: < 2s
- Database query time: < 50ms
- Uptime: 99.9%

### Code Quality
- Test coverage: > 80%
- ESLint compliance: 100%
- TypeScript (future migration)
- Code review required for all PRs

---

## Summary

This Smart Fitness Companion Web App provides a comprehensive full-stack solution for fitness tracking, workout planning, and AI-powered coaching. The architecture is scalable, secure, and follows modern web development best practices.

**Key Highlights**:
- ✅ RESTful API design with clear separation of concerns
- ✅ MongoDB schema optimized for fitness data
- ✅ React components with Tailwind CSS for responsive UI
- ✅ JWT authentication for secure access
- ✅ Activity tracking feature fully implemented
- ✅ Data visualization with Recharts
- 🔜 AI-powered workout recommendations
- 🔜 Comprehensive nutrition tracking

**Tech Stack Strengths**:
- MERN stack for rapid development
- Mongoose for elegant MongoDB modeling
- Tailwind CSS for consistent, responsive design
- Recharts for beautiful data visualization
- Modular architecture for easy feature additions

---

**Document Version**: 1.0  
**Last Updated**: November 10, 2025  
**Author**: Software Engineer (AI Team)
