# Quick Start Guide

## Prerequisites
- Node.js installed
- MySQL installed and running
- Firebase project created

## Step 1: Backend Setup

```bash
cd Backend
npm install
```

Create `.env` file:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=rudo_assignment
FIREBASE_PROJECT_ID=rudo-assignment
FIREBASE_PRIVATE_KEY=your_private_key
FIREBASE_CLIENT_EMAIL=your_client_email
PORT=3000
```

Start backend:
```bash
npm start
```

## Step 2: Frontend Setup

```bash
cd Frontend/my-react-app
npm install
```

Create `.env` file:
```env
VITE_API_BASE_URL=http://localhost:3000/api
```

Start frontend:
```bash
npm run dev
```

## Step 3: Access Application

Open browser: `http://localhost:5173` (or port shown in terminal)

1. Register a new account
2. Create a group
3. Add expenses
4. View balances and simplify debts

## Getting Firebase Credentials

1. Go to Firebase Console → Project Settings → Service Accounts
2. Click "Generate new private key"
3. Copy `private_key`, `client_email`, and `project_id` to backend `.env`
4. Enable Email/Password authentication in Firebase Console

## Testing the API

Get your Firebase token from browser console:
```javascript
localStorage.getItem('firebaseToken')
```

Use it in API calls:
```bash
curl -H "Authorization: Bearer YOUR_TOKEN" http://localhost:3000/api/users/me
```

