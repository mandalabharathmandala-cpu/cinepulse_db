# CinePulse User Authentication System

## Overview
A complete user sign-up/sign-in authentication system has been integrated into CinePulse with database support, backend API routes, and frontend UI components.

## What's New

### 1. **Database**
- Uses existing `users` table with the following fields:
  - `id` - Primary key (auto-increment)
  - `name` - User's full name
  - `email` - Unique email (used for login)
  - `password_hash` - Encrypted password
  - `phone` - Optional phone number
  - `city` - City preference
  - `is_verified` - Email verification status
  - `created_at` / `updated_at` - Timestamps

### 2. **Backend API Routes**

#### Sign Up
```
POST /api/auth/signup
Body: {
  name: "John Doe",
  email: "john@example.com",
  password: "password123",
  confirmPassword: "password123",
  phone: "9876543210" (optional),
  city: "Chennai" (optional)
}
Response: {
  success: true,
  data: { userId, email },
  message: "Sign up successful!"
}
```

#### Sign In
```
POST /api/auth/signin
Body: {
  email: "john@example.com",
  password: "password123"
}
Response: {
  success: true,
  data: { userId, name, email, sessionToken },
  message: "Sign in successful!"
}
```

#### Get User Profile
```
GET /api/auth/profile/:userId
Response: User profile data
```

#### Update Profile
```
PUT /api/auth/profile/:userId
Body: { name, phone, city }
Response: Updated user data
```

#### Sign Out
```
POST /api/auth/signout
Response: { success: true, message: "Signed out successfully" }
```

### 3. **Frontend Components**

#### Sign-In Modal
- Email and password input fields
- Form validation
- Link to switch to sign-up
- Toast notifications for feedback

#### Sign-Up Modal
- Full name, email, password fields
- Password confirmation validation
- Minimum 6 character password requirement
- Link to switch to sign-in

#### User Profile Display
- Sign-in button replaced with user's name when logged in
- User data persisted in browser's localStorage
- Automatic login when page is refreshed

### 4. **File Changes**

#### New Files:
- `models/userModel.js` - User database operations

#### Modified Files:
- `controllers/controller.js` - Added `AuthController` class
- `routes/routes.js` - Added authentication routes
- `server.js` - Initialize users table on startup
- `public/index.html` - Add sign-in/sign-up modals
- `public/js/script.js` - Add authentication functions
- `public/css/style.css` - Add modal styling

## How to Use

### As a User:
1. Click "Sign In" button in header
2. Either:
   - **Sign Up**: Create new account with name, email, password
   - **Sign In**: Login with existing email and password
3. After successful login:
   - User's name displays in header
   - Session data saved to browser storage
   - Automatic login on page refresh

### Testing:
```bash
# Sign Up
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name":"John Doe",
    "email":"john@example.com",
    "password":"password123",
    "confirmPassword":"password123"
  }'

# Sign In
curl -X POST http://localhost:5000/api/auth/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email":"john@example.com",
    "password":"password123"
  }'
```

## Security Notes

### Current Implementation:
- ✅ Password validation (min 6 characters)
- ✅ Email uniqueness check
- ✅ Session tokens generated
- ✅ User data persisted locally

### Production Improvements Needed:
- 🔴 Passwords should be hashed using bcrypt
- 🔴 Implement JWT tokens with expiration
- 🔴 Add HTTPS/SSL encryption
- 🔴 Implement CSRF protection
- 🔴 Rate limiting on auth endpoints
- 🔴 Email verification workflow

## Future Enhancements

- [ ] Password reset/recovery
- [ ] Email verification
- [ ] Social login (Google, Facebook)
- [ ] Two-factor authentication
- [ ] User profile picture upload
- [ ] Booking history for logged-in users
- [ ] Saved preferences and wishlist
- [ ] Advanced session management

## Browser Storage

User data is stored in `localStorage` under the key `cinepulse_user`:
```javascript
{
  userId: 31,
  name: "John Doe",
  email: "john@example.com",
  sessionToken: "MzE6am9obkBleGFtcGxlLmNvbTox..."
}
```

To clear user session:
```javascript
localStorage.removeItem('cinepulse_user');
```

## Error Handling

The system handles various error scenarios:
- ✅ Missing required fields
- ✅ Password mismatch
- ✅ Email already registered
- ✅ Invalid credentials
- ✅ User not found
- ✅ Network errors

---

**Status**: ✅ Fully Implemented & Tested  
**Last Updated**: March 28, 2026
