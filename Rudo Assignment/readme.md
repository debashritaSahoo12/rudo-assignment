# Rudo Assignment - Splitwise-like Expense Sharing App

A full-stack expense sharing application similar to Splitwise, built with Node.js/Express backend and React frontend, using Firebase Authentication.

## Features

- ✅ Firebase Authentication (mandatory)
- ✅ User management and profiles
- ✅ Groups (create, add/remove members, view)
- ✅ Expenses with multiple split types (EQUAL, EXACT, PERCENT)
- ✅ Balance calculation and tracking
- ✅ Debt simplification algorithm (mandatory)
- ✅ Settlements
- ✅ Firebase Cloud Messaging (FCM) notifications (optional)

## Tech Stack

### Backend
- Node.js with Express
- MySQL database
- Firebase Admin SDK for authentication
- Firebase Cloud Messaging for notifications

### Frontend
- React with Vite
- Tailwind CSS
- Firebase SDK
- React Router
- Axios for API calls

## Project Structure

```
.
├── Backend/
│   ├── config/
│   │   ├── database.js       # MySQL connection and schema
│   │   └── firebase.js        # Firebase Admin initialization
│   ├── controllers/           # Request handlers
│   ├── middleware/
│   │   └── auth.js            # Firebase token verification
│   ├── routes/                # API routes
│   ├── services/              # Business logic
│   │   ├── balanceService.js
│   │   ├── debtSimplifier.js
│   │   └── notificationService.js
│   ├── server.js              # Express server entry point
│   └── package.json
│
└── Frontend/
    └── my-react-app/
        ├── src/
        │   ├── components/
        │   ├── config/
        │   │   ├── api.js
        │   │   └── firebase.js
        │   ├── context/
        │   │   └── AuthContext.jsx
        │   ├── pages/
        │   │   ├── Login.jsx
        │   │   ├── Register.jsx
        │   │   ├── Dashboard.jsx
        │   │   ├── Groups.jsx
        │   │   ├── GroupDetail.jsx
        │   │   ├── Expenses.jsx
        │   │   └── Balances.jsx
        │   ├── App.jsx
        │   └── main.jsx
        └── package.json
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MySQL (v8 or higher)
- Firebase project with Authentication enabled
- Firebase Admin SDK service account key (optional, for production)

### Backend Setup

1. Navigate to the Backend directory:
```bash
cd Backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the Backend directory:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=rudo_assignment

FIREBASE_PROJECT_ID=rudo-assignment
FIREBASE_PRIVATE_KEY=your_private_key_here
FIREBASE_CLIENT_EMAIL=your_client_email_here

PORT=3000
```

**Note:** For Firebase Admin SDK setup:
- Go to Firebase Console → Project Settings → Service Accounts
- Generate a new private key
- Copy the `private_key`, `client_email`, and `project_id` to your `.env` file
- Make sure to replace `\n` in the private key with actual newlines

4. Start the server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The server will automatically create the database and tables on first run.

### Frontend Setup

1. Navigate to the Frontend directory:
```bash
cd Frontend/my-react-app
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the Frontend/my-react-app directory:
```env
VITE_API_BASE_URL=http://localhost:3000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173` (or the port Vite assigns).

## Firebase Setup

### Getting Firebase Tokens for Testing

1. **Create a Firebase Project:**
   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project or use existing project `rudo-assignment`

2. **Enable Authentication:**
   - Go to Authentication → Sign-in method
   - Enable Email/Password authentication

3. **Get Firebase Config:**
   - Go to Project Settings → General
   - Scroll down to "Your apps"
   - Copy the Firebase configuration (already included in `Frontend/my-react-app/src/config/firebase.js`)

4. **For Backend (Firebase Admin):**
   - Go to Project Settings → Service Accounts
   - Click "Generate new private key"
   - Download the JSON file
   - Extract `private_key`, `client_email`, and `project_id` to `.env`

5. **Testing Authentication:**
   - Register a new user through the frontend
   - The Firebase token will be automatically stored and sent with API requests
   - You can also get the token from browser console: `localStorage.getItem('firebaseToken')`

## API Documentation

### Base URL
```
http://localhost:3000/api
```

All protected routes require Firebase token in the Authorization header:
```
Authorization: Bearer <firebase_token>
```

### Authentication

#### Verify Token
```
GET /auth/verify
```

### Users

#### Get Current User Profile
```
GET /users/me
```

#### Get User Balances
```
GET /users/balances
GET /users/balances?groupId=1
```

#### Register FCM Token (Optional)
```
POST /users/fcm-token
Body: { token: string, deviceInfo?: string }
```

### Groups

#### Create Group
```
POST /groups
Body: { name: string, description?: string }
```

#### Get User's Groups
```
GET /groups
```

#### Get Group by ID
```
GET /groups/:id
```

#### Update Group
```
PUT /groups/:id
Body: { name?: string, description?: string }
```

#### Delete Group
```
DELETE /groups/:id
```

#### Add Member to Group
```
POST /groups/:id/members
Body: { userId: number }
```

#### Remove Member from Group
```
DELETE /groups/:id/members/:userId
```

#### Get Group Members
```
GET /groups/:id/members
```

### Expenses

#### Create Expense
```
POST /expenses
Body: {
  description: string,
  amount: number,
  paidBy: number (user_id),
  groupId?: number,
  splitType: "EQUAL" | "EXACT" | "PERCENT",
  participants: [
    { userId: number, shareAmount?: number, sharePercent?: number }
  ]
}
```

**Split Types:**
- `EQUAL`: Split equally among all participants
- `EXACT`: Each participant pays exact amount (sum must equal total)
- `PERCENT`: Split by percentage (sum must equal 100%)

#### Get Expenses
```
GET /expenses
GET /expenses?groupId=1
```

#### Get Expense by ID
```
GET /expenses/:id
```

#### Update Expense
```
PUT /expenses/:id
Body: { description?: string, amount?: number, splitType?: string, participants?: array }
```

#### Delete Expense
```
DELETE /expenses/:id
```

### Balances

#### Get Balances
```
GET /balances
GET /balances?groupId=1
```

#### Simplify Debts
```
GET /balances/simplify
GET /balances/simplify?groupId=1
```

Returns minimal transactions needed to settle all debts.

### Settlements

#### Create Settlement
```
POST /settlements
Body: {
  paidBy: number (user_id),
  paidTo: number (user_id),
  amount: number,
  groupId?: number,
  notes?: string
}
```

#### Get Settlements
```
GET /settlements
GET /settlements?groupId=1
```

#### Get Settlement by ID
```
GET /settlements/:id
```

## Example API Usage

### Creating an Expense

```bash
curl -X POST http://localhost:3000/api/expenses \
  -H "Authorization: Bearer YOUR_FIREBASE_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "description": "Dinner at restaurant",
    "amount": 100.00,
    "paidBy": 1,
    "groupId": 1,
    "splitType": "EQUAL",
    "participants": [
      { "userId": 1 },
      { "userId": 2 },
      { "userId": 3 }
    ]
  }'
```

### Viewing Balances

```bash
curl -X GET http://localhost:3000/api/users/balances \
  -H "Authorization: Bearer YOUR_FIREBASE_TOKEN"
```

### Debt Simplification

```bash
curl -X GET http://localhost:3000/api/balances/simplify?groupId=1 \
  -H "Authorization: Bearer YOUR_FIREBASE_TOKEN"
```

**Response Example:**
```json
{
  "simplifiedPayments": [
    {
      "from": { "id": 1, "name": "Alice" },
      "to": { "id": 2, "name": "Bob" },
      "amount": 25.50
    },
    {
      "from": { "id": 3, "name": "Charlie" },
      "to": { "id": 2, "name": "Bob" },
      "amount": 15.00
    }
  ],
  "originalTransactions": 5,
  "simplifiedTransactions": 2,
  "reduction": 3
}
```

## Debt Simplification Algorithm

The debt simplification algorithm uses a greedy approach:

1. **Net Balance Calculation:** Calculates net balance for each user (total owed - total owed to them)
2. **Separation:** Separates users into debtors (negative balance) and creditors (positive balance)
3. **Greedy Matching:** Matches largest debtor with largest creditor
4. **Minimization:** Reduces the number of transactions needed to settle all debts

This ensures the minimum number of transactions while maintaining the same net balances.

## Assumptions

1. **User IDs:** The frontend currently requires manual entry of user IDs for adding members and creating expenses. In production, you would implement user search by email/name.

2. **FCM Notifications:** FCM setup requires additional configuration:
   - Service worker for web push notifications
   - Firebase Cloud Messaging setup in Firebase Console
   - Browser permission requests

3. **Database:** MySQL is used, but the schema can be easily adapted to PostgreSQL.

4. **Error Handling:** Basic error handling is implemented. Production should include more comprehensive error logging and monitoring.

5. **Security:** 
   - All protected routes verify Firebase tokens
   - Users can only access resources they own or are members of
   - Input validation is performed on all endpoints

## Development Notes

- The backend automatically creates database tables on first run
- Firebase tokens are stored in localStorage on the frontend
- The debt simplification algorithm works at both group and global levels
- Balances are automatically recalculated when expenses are created, updated, or deleted

## Troubleshooting

1. **Database Connection Issues:**
   - Ensure MySQL is running
   - Check `.env` file has correct credentials
   - Verify database name exists or let the app create it

2. **Firebase Authentication Errors:**
   - Verify Firebase config in frontend
   - Check Firebase Admin credentials in backend `.env`
   - Ensure Email/Password auth is enabled in Firebase Console

3. **CORS Issues:**
   - Backend has CORS enabled for all origins (adjust for production)
   - Check API base URL in frontend `.env`

## License

ISC

