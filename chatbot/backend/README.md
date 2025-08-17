# Backend - AI Chatbot

Node.js backend server for the AI Chatbot application with OpenAI integration.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB (local or cloud)
- OpenAI API Key

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Start production server
npm start
```

### Environment Variables

Create `.env` file:

```env
# Server Configuration
PORT=3001
NODE_ENV=development

# Frontend URL (for CORS)
FRONTEND_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://localhost:27017/chatbot

# JWT Secret (use a strong secret in production)
JWT_SECRET=your-super-secret-jwt-key

# OpenAI API Key
OPENAI_API_KEY=your-openai-api-key-here
```

## 📁 Project Structure

```
backend/
├── models/              # MongoDB schemas
│   ├── User.js         # User model
│   └── Conversation.js # Conversation model
├── routes/             # API endpoints
│   ├── auth.js         # Authentication routes
│   └── chat.js         # Chat/OpenAI routes
├── middleware/         # Custom middleware
│   ├── auth.js         # JWT authentication
│   └── validation.js   # Request validation
├── server.js           # Main server file
└── package.json        # Dependencies
```

## 🔧 API Endpoints

### Authentication Routes (`/api/auth`)

```
POST /api/auth/register    # Register new user
POST /api/auth/login       # Login user
GET  /api/auth/profile     # Get user profile (protected)
```

### Chat Routes (`/api/chat`)

```
POST   /api/chat/message              # Send message to AI (protected)
GET    /api/chat/conversations        # Get user conversations (protected)
GET    /api/chat/conversations/:id    # Get specific conversation (protected)
DELETE /api/chat/conversations/:id    # Delete conversation (protected)
DELETE /api/chat/conversations        # Clear all conversations (protected)
```

### Health Check

```
GET /api/health    # Server health status
```

## 🔐 Security Features

### Authentication
- **JWT tokens** with 7-day expiration
- **bcrypt** password hashing (12 salt rounds)
- **Protected routes** with auth middleware
- **Token validation** on each request

### Security Middleware
- **Helmet.js** for security headers
- **CORS** configured for specific origins
- **Rate limiting** (100 requests per 15 minutes)
- **Input validation** using Joi schemas
- **Error handling** with sanitized responses

## 🤖 OpenAI Integration

### Configuration
- Uses **GPT-3.5 Turbo** model
- **Context management** (last 10 messages)
- **System prompts** for AI personality
- **Error handling** with fallback responses
- **Token optimization** (150 max tokens per response)

### Chat Features
- Conversation context preservation
- Real-time response generation
- Error resilience with fallback messages
- Conversation history storage

## 💾 Database Schema

### User Model
```javascript
{
  name: String,          // User's full name
  email: String,         // Unique email address
  password: String,      // Hashed password
  createdAt: Date,       // Account creation date
  lastLogin: Date        // Last login timestamp
}
```

### Conversation Model
```javascript
{
  userId: ObjectId,      // Reference to user
  messages: [{           // Array of messages
    text: String,        // Message content
    isUser: Boolean,     // User or AI message
    timestamp: Date      // Message timestamp
  }],
  title: String,         // Conversation title
  createdAt: Date,       // Creation date
  updatedAt: Date        // Last update
}
```

## 🔍 Key Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **jsonwebtoken**: JWT authentication
- **bcryptjs**: Password hashing
- **openai**: OpenAI API client
- **joi**: Input validation
- **helmet**: Security headers
- **express-rate-limit**: Rate limiting
- **cors**: Cross-origin requests
- **dotenv**: Environment variables

## 🛡️ Middleware

### Authentication (`auth.js`)
- JWT token validation
- User session management
- Protected route access
- Error handling

### Validation (`validation.js`)
- Input schema validation
- Request body sanitization
- Error message formatting
- Type checking

## 🚨 Error Handling

- **Centralized error middleware**
- **Sanitized error responses**
- **Development vs production modes**
- **Logging for debugging**
- **Graceful OpenAI API failures**

## 🌐 Deployment

### Environment Setup

**Production `.env`:**
```env
NODE_ENV=production
PORT=3001
FRONTEND_URL=https://your-frontend-domain.com
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/chatbot
JWT_SECRET=super-secure-production-secret
OPENAI_API_KEY=your-openai-key
```

### Deployment Platforms

#### Railway
```bash
railway login
railway init
railway up
```

#### Heroku
```bash
heroku create your-app-name
git push heroku main
heroku config:set NODE_ENV=production
```

#### Docker
```dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3001
CMD ["npm", "start"]
```

## 📊 Monitoring & Health

### Health Check Endpoint
```
GET /api/health
Response: {
  "status": "OK",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "environment": "development"
}
```

### Logging
- Request/response logging
- Error logging
- Database connection status
- OpenAI API call logs

## 🔧 Development Scripts

```bash
npm run dev    # Start with nodemon (development)
npm start      # Start production server
npm test       # Run tests (if configured)
```

## 🛠️ Development Tips

### Database Setup
```bash
# Start MongoDB locally
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env
```

### OpenAI API Key
1. Get API key from [OpenAI Platform](https://platform.openai.com/)
2. Add to `.env` file
3. Monitor usage on OpenAI dashboard

### Testing API Endpoints

Use tools like Postman or curl:

```bash
# Register user
curl -X POST http://localhost:3001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Send chat message (with JWT token)
curl -X POST http://localhost:3001/api/chat/message \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{"message":"Hello, AI!"}'
```

## 🚨 Common Issues

### MongoDB Connection
- Ensure MongoDB is running
- Check connection string
- Verify network access (Atlas)

### OpenAI API Issues
- Verify API key validity
- Check rate limits
- Monitor token usage

### Authentication Problems
- Check JWT secret
- Verify token format
- Check token expiration

## 🔮 Future Enhancements

- Message search functionality
- Conversation analytics
- Admin dashboard
- Multiple AI model support
- Message attachments
- WebSocket integration
- Caching layer (Redis)
- API rate limiting per user
- Conversation export
- Message reactions
