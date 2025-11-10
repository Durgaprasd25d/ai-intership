# Smart Fitness Companion Web App - Cross-Functional Team Deliverables

---

## 🔧 Software Engineer (Frontend + Backend)

### Full-Stack Architecture
**Tech Stack**: React 18 + Vite + Tailwind CSS | Node.js + Express + MongoDB

**System Design**: Three-tier architecture with React frontend (port 5173), Express REST API (port 5000), and MongoDB database. JWT-based authentication with bcrypt password hashing. AI service integration via REST endpoints.

### Database Schema
**Core Collections**:
- **Users**: Profile data (age, weight, height, fitness level), goals, preferences
- **Activities**: Type, duration, calories, distance, heart rate, notes (indexed by userId + date)
- **Workouts**: Exercise plans with sets/reps/weight, AI-generated flag, completion tracking
- **Nutrition**: Daily meals with macros (protein/carbs/fats), water intake, calorie totals

### Key API Endpoints
- **Auth**: `/api/auth/register`, `/api/auth/login`, `/api/auth/me`
- **Activities**: CRUD operations + `/api/activities/stats` (aggregated metrics)
- **Workouts**: `/api/workouts/recommended` (AI-powered suggestions)
- **AI Coach**: `/api/ai/workout-plan`, `/api/ai/nutrition-advice`, `/api/ai/insights`

### Example Feature: Activity Tracker
**Backend** (`/backend/routes/activities.js`): POST endpoint validates input, auto-calculates calories using MET values (Running: 9.8, Cycling: 7.5, Yoga: 2.5), stores in MongoDB. GET `/stats` aggregates total duration, calories, distance with daily averages.

**Frontend** (`ActivityLogger.jsx`): Form with activity type selector (8 types with emoji icons), duration/distance/heart rate inputs. Submits to API with JWT token. `ActivityChart.jsx` uses Recharts to visualize trends (LineChart for calories/duration, BarChart for activity breakdown).

**Formula**: `Calories = MET × weight(kg) × duration(hours)`

---

## 📊 Product Analyst

### User Personas
**Persona 1 - Busy Professional (Sarah, 32)**: Limited time, needs quick 30-min workouts, tracks progress via mobile, goal: maintain fitness and reduce stress.

**Persona 2 - Fitness Enthusiast (Mike, 25)**: Gym regular, wants structured programs, tracks macros meticulously, goal: muscle gain with data-driven insights.

**Persona 3 - Beginner (Emma, 45)**: New to fitness, needs guidance and motivation, prefers low-impact activities, goal: weight loss and habit formation.

### Core Pain Points
1. **Fragmented Tools**: Users juggle multiple apps for workouts, nutrition, and progress tracking
2. **Generic Plans**: One-size-fits-all programs ignore individual fitness levels and goals
3. **Lack of Guidance**: Beginners struggle without personalized coaching and form feedback
4. **Motivation Gaps**: No accountability or insights to maintain consistency

### Product Requirements (PRD Summary)
**MVP Features**: User authentication, activity logging with auto-calorie calculation, workout library with filtering, basic nutrition tracking, dashboard with progress charts.

**Success Metrics**: 
- User Engagement: 70% weekly active users, 4+ activities logged/week
- Retention: 60% 30-day retention, 40% 90-day retention
- Feature Adoption: 80% use activity tracker, 50% use AI recommendations within first week

### Post-Launch Measurement
**Analytics Events**: Track `activity_logged`, `workout_completed`, `ai_recommendation_viewed`, `ai_recommendation_applied`. Measure feature adoption via funnel analysis (view → interact → complete). Use cohort analysis for retention trends. A/B test AI recommendation UI to optimize conversion.

---

## 🎨 UI/UX Designer

### Visual Layout & Flow

**Onboarding Screens** (3-step flow):
1. **Welcome**: Hero image with fitness imagery, value proposition, "Get Started" CTA
2. **Profile Setup**: Form with age/weight/height, fitness level selector (beginner/intermediate/advanced), goal chips (weight loss, muscle gain, endurance)
3. **Preferences**: Workout days selector (calendar UI), duration slider, equipment checklist

**Dashboard Layout**:
- **Top**: Header with user avatar, notification bell, settings icon
- **Hero Section**: 4 metric cards (activities, duration, calories, distance) with gradient backgrounds
- **Main Content**: 2-column grid - Left: Activity trends chart (line graph), Right: Quick action buttons (Log Activity, Start Workout)
- **Bottom**: Activity breakdown (bar chart), recent activities list with swipe-to-delete

### Accessibility & Responsiveness
**Accessibility**: WCAG 2.1 AA compliance - semantic HTML, ARIA labels, keyboard navigation, 4.5:1 color contrast, focus indicators, screen reader support.

**Responsive Design**: Mobile-first approach with breakpoints at 640px (sm), 768px (md), 1024px (lg). Stack cards vertically on mobile, 2-column grid on tablet, 3-column on desktop. Touch targets minimum 44×44px. Collapsible sidebar on mobile.

### Design System

**Color Palette**:
- Primary: `#3B82F6` (Blue 500) - CTAs, links, active states
- Secondary: `#8B5CF6` (Purple 500) - AI features, premium elements
- Success: `#10B981` (Green 500) - Completed workouts, positive metrics
- Warning: `#F59E0B` (Amber 500) - Calorie alerts, reminders
- Danger: `#EF4444` (Red 500) - Delete actions, errors
- Neutrals: Gray 50-900 for backgrounds, text, borders

**Typography**:
- Headings: `Inter` font, weights 600-800, sizes 24-48px
- Body: `Inter` font, weight 400, size 16px, line-height 1.5
- Captions: Weight 500, size 14px, letter-spacing 0.5px

---

## 🤖 AI Engineer

### AI Module: Personalized Workout Recommender

**Problem**: Generic workout plans ignore individual fitness levels, equipment availability, and progress patterns, leading to poor adherence and suboptimal results.

**Solution**: Hybrid recommendation system combining collaborative filtering (user similarity) and content-based filtering (exercise attributes) with rule-based constraints.

### ML Model Approach

**Algorithm**: Matrix Factorization (SVD) + Multi-Armed Bandit (Thompson Sampling)

**Training Data**:
- User features: Age, weight, fitness level, goals, workout history, completion rate
- Exercise features: Muscle groups, difficulty, equipment, duration, MET value
- Interaction matrix: User × Exercise with ratings (completion + user feedback)

**Model Pipeline**:
1. **Feature Engineering**: Normalize user metrics, encode categorical variables (one-hot for equipment, ordinal for difficulty)
2. **Collaborative Filtering**: SVD to find latent factors (k=20 dimensions) representing user preferences and exercise characteristics
3. **Content-Based Filtering**: Cosine similarity between user goal vector and exercise attribute vector
4. **Hybrid Score**: `0.6 × CF_score + 0.4 × CB_score`
5. **Exploration**: Thompson Sampling to balance exploitation (high-scoring exercises) and exploration (new exercises)

### Input/Output Data

**Input** (API Request):
```json
{
  "userId": "user123",
  "goal": "muscle_gain",
  "daysPerWeek": 4,
  "duration": 60,
  "equipment": ["dumbbells", "barbell"],
  "targetMuscles": ["chest", "back"]
}
```

**Output** (API Response):
```json
{
  "planId": "plan456",
  "confidence": 0.87,
  "workouts": [
    {
      "day": "Monday",
      "name": "Upper Push",
      "exercises": [
        {"name": "Bench Press", "sets": 4, "reps": 8, "weight": 60}
      ]
    }
  ]
}
```

### Integration Pipeline

**Architecture**: Microservice pattern - Python FastAPI service (port 8000) with scikit-learn/TensorFlow. Node.js backend calls AI service via HTTP.

**Workflow**: User requests plan → Node.js validates input → POST to `/ai/generate-plan` → Python service loads model, generates recommendations → Returns JSON → Node.js stores in MongoDB → Frontend displays.

**Retraining**: Weekly batch job using new user activity data. Incremental learning for real-time personalization.

### Evaluation Metric

**Primary Metric**: **Workout Completion Rate (WCR)** = (Completed Workouts / Recommended Workouts) × 100

**Target**: WCR > 75% indicates high relevance and user satisfaction.

**Secondary Metrics**: 
- Precision@K (top 10 exercises match user preferences)
- User feedback score (1-5 stars)
- Time-to-first-completion (engagement speed)

**A/B Testing**: Control group (random recommendations) vs. Treatment group (AI recommendations). Measure WCR difference with 95% confidence interval.

---

## 📋 Summary

This cross-functional deliverable demonstrates:
- **Software Engineer**: Scalable MERN architecture with implemented activity tracking feature
- **Product Analyst**: Data-driven user personas, clear success metrics, and measurement strategy
- **UI/UX Designer**: Accessible, responsive design with comprehensive design system
- **AI Engineer**: Hybrid ML recommendation system with clear evaluation metrics

**Next Steps**: Implement remaining features (nutrition tracking, AI coach UI), conduct user testing, deploy to production with monitoring.
