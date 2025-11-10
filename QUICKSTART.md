# Smart Fitness Companion - Quick Start Guide

## 🚀 Getting Started in 5 Minutes

This guide will help you run the Smart Fitness Companion Web App locally.

---

## Prerequisites

- **Node.js**: v22+ (already available in sandbox)
- **MongoDB**: Running instance (local or Atlas)
- **npm**: Comes with Node.js

---

## Step 1: Install Dependencies

### Backend
```bash
cd /vercel/sandbox/backend
npm install
```

### Frontend
```bash
cd /vercel/sandbox/frontend
npm install
```

---

## Step 2: Configure Environment Variables

### Backend Environment
Create `/vercel/sandbox/backend/.env`:

```bash
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fitness-app
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
FRONTEND_URL=http://localhost:5173
```

**Note**: Change `MONGODB_URI` if using MongoDB Atlas or a different connection string.

---

## Step 3: Start MongoDB

### Option A: Local MongoDB
```bash
# If MongoDB is installed locally
mongod
```

### Option B: MongoDB Atlas (Cloud)
1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

### Option C: Docker
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

---

## Step 4: Start the Application

### Terminal 1: Start Backend
```bash
cd /vercel/sandbox/backend
npm run dev
```

**Expected Output**:
```
Server running on port 5000
✅ MongoDB connected
```

### Terminal 2: Start Frontend
```bash
cd /vercel/sandbox/frontend
npm run dev
```

**Expected Output**:
```
VITE v7.1.7  ready in 500 ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

---

## Step 5: Access the Application

Open your browser and navigate to:
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api/health

---

## 🧪 Testing the Activity Tracker Feature

### 1. Register a User

**API Request** (using curl or Postman):
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "profile": {
      "name": "John Doe",
      "age": 28,
      "gender": "male",
      "height": 175,
      "weight": 75,
      "fitnessLevel": "intermediate"
    }
  }'
```

**Response**:
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": { ... }
}
```

**Save the token** - you'll need it for authenticated requests.

---

### 2. Log an Activity

**API Request**:
```bash
curl -X POST http://localhost:5000/api/activities \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "type": "running",
    "duration": 45,
    "distance": 7.5,
    "heartRate": 145,
    "notes": "Morning run, felt great!"
  }'
```

**Response**:
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "userId": "...",
    "type": "running",
    "duration": 45,
    "calories": 520,
    "distance": 7.5,
    "heartRate": 145,
    "notes": "Morning run, felt great!",
    "date": "2025-11-10T08:30:00.000Z"
  }
}
```

---

### 3. Get Activity Statistics

**API Request**:
```bash
curl -X GET "http://localhost:5000/api/activities/stats?period=week" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response**:
```json
{
  "success": true,
  "period": "week",
  "data": {
    "totalActivities": 5,
    "totalDuration": 225,
    "totalCalories": 2600,
    "totalDistance": 37.5,
    "averageHeartRate": 142,
    "activityBreakdown": {
      "running": {
        "count": 3,
        "totalDuration": 135,
        "totalCalories": 1560
      },
      "cycling": {
        "count": 2,
        "totalDuration": 90,
        "totalCalories": 1040
      }
    },
    "dailyAverage": {
      "duration": 32,
      "calories": 371
    }
  }
}
```

---

### 4. View Activities in Frontend

1. Navigate to http://localhost:5173
2. Login with your credentials
3. Go to the **Fitness Activities** page
4. Click **"Log Activity"** tab
5. Fill in the form:
   - Select activity type (e.g., Running 🏃)
   - Enter duration: 30 minutes
   - Enter distance: 5 km
   - Enter heart rate: 140 bpm
   - Add notes (optional)
6. Click **"Log Activity"** button
7. Switch to **"Dashboard"** tab to see your stats and charts

---

## 📊 Understanding the Dashboard

### Summary Cards
- **Total Activities**: Count of all logged activities
- **Total Duration**: Sum of all activity durations (in hours)
- **Calories Burned**: Total calories burned across all activities
- **Distance**: Total distance covered (in km)

### Activity Trends Chart
- **Line Chart**: Shows calories and duration over time
- **X-axis**: Dates
- **Y-axis (Left)**: Calories
- **Y-axis (Right)**: Duration (minutes)

### Activity Breakdown Chart
- **Bar Chart**: Compares different activity types
- **Metrics**: Count, Duration, Calories per activity type

### Daily Averages
- **Duration**: Average minutes per day
- **Calories**: Average calories burned per day

---

## 🔧 Troubleshooting

### Issue: "MongoDB connection error"
**Solution**: 
- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- Verify network connectivity

### Issue: "Port 5000 already in use"
**Solution**:
```bash
# Find process using port 5000
lsof -i :5000

# Kill the process
kill -9 <PID>

# Or change PORT in .env
PORT=5001
```

### Issue: "CORS error in browser"
**Solution**:
- Verify `FRONTEND_URL` in backend `.env` matches frontend URL
- Check CORS configuration in `server.js`

### Issue: "Token invalid" error
**Solution**:
- Ensure you're sending the token in the Authorization header
- Format: `Authorization: Bearer <token>`
- Token might be expired (default: 7 days)

---

## 🧪 Running Tests

### Backend Tests (Future)
```bash
cd /vercel/sandbox/backend
npm test
```

### Frontend Tests (Future)
```bash
cd /vercel/sandbox/frontend
npm test
```

---

## 📁 Project Structure

```
/vercel/sandbox/
├── backend/
│   ├── models/
│   │   └── Activity.js          ✅ Activity schema
│   ├── routes/
│   │   └── activities.js        ✅ Activity endpoints
│   ├── middleware/
│   │   ├── auth.js              ✅ JWT authentication
│   │   └── errorHandler.js      ✅ Error handling
│   ├── server.js                ✅ Express server
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── activity/
│   │   │   │   └── ActivityLogger.jsx    ✅ Activity form
│   │   │   └── dashboard/
│   │   │       └── ActivityChart.jsx     ✅ Charts & stats
│   │   ├── pages/
│   │   │   └── FitnessActivities.jsx     ✅ Main page
│   │   └── App.jsx
│   └── package.json
│
└── Documentation/
    ├── FITNESS_APP_ARCHITECTURE.md       ✅ Full architecture
    ├── TEAM_DELIVERABLES.md              ✅ Team deliverables
    └── QUICKSTART.md                     ✅ This file
```

---

## 🎯 Next Steps

### Immediate Tasks
1. ✅ Activity Tracker - **IMPLEMENTED**
2. 🔜 User Authentication UI
3. 🔜 Workout Builder
4. 🔜 Nutrition Tracker
5. 🔜 AI Coach Integration

### Future Enhancements
- Social features (friend challenges)
- Wearable device integration
- Video exercise library
- Mobile app (React Native)
- Premium features

---

## 📚 Additional Resources

- **Full Architecture**: See `FITNESS_APP_ARCHITECTURE.md`
- **Team Deliverables**: See `TEAM_DELIVERABLES.md`
- **API Documentation**: http://localhost:5000/api/health (when running)

---

## 🆘 Need Help?

### Common Commands

```bash
# Check Node.js version
node --version

# Check npm version
npm --version

# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Check MongoDB status
mongosh --eval "db.adminCommand('ping')"

# View backend logs
cd /vercel/sandbox/backend
npm run dev | tee backend.log

# View frontend logs
cd /vercel/sandbox/frontend
npm run dev | tee frontend.log
```

---

## ✅ Success Checklist

- [ ] MongoDB is running
- [ ] Backend dependencies installed
- [ ] Frontend dependencies installed
- [ ] Environment variables configured
- [ ] Backend server running on port 5000
- [ ] Frontend server running on port 5173
- [ ] Can access http://localhost:5173
- [ ] Can register a user via API
- [ ] Can log an activity via API
- [ ] Can view activity stats via API
- [ ] Can see charts in frontend dashboard

---

**Happy Coding! 💪🏃‍♂️📊**

For questions or issues, refer to the architecture documentation or check the console logs.
