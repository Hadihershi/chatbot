# AI Chatbot Application

A modern, full-stack chatbot application built with **Next.js** (frontend) and **Node.js** (backend) that integrates with the OpenAI GPT API.

## 🌟 Features

- **Modern Chat Interface**: Beautiful, responsive chat UI with message bubbles
- **User Authentication**: Secure register/login system with JWT tokens
- **Persistent Conversations**: Chat history stored in localStorage and MongoDB
- **OpenAI Integration**: Powered by GPT-3.5 Turbo for intelligent responses
- **Multi-user Support**: Each user has their own conversation history
- **Real-time Chat**: Instant message exchange with loading indicators
- **Clear History**: Option to clear chat history
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Security Features**: Rate limiting, input validation, secure headers

## 🏗️ Architecture

```
chatbot/
├── frontend/          # Next.js React application
│   ├── app/          # App router pages
│   ├── components/   # Reusable React components
│   └── ...
└── backend/          # Node.js Express server
    ├── models/       # MongoDB schemas
    ├── routes/       # API endpoints
    ├── middleware/   # Auth & validation
    └── ...
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or MongoDB Atlas)
- OpenAI API Key

### 1. Clone and Setup

```bash
# Clone the repository
git clone <repository-url>
cd chatbot

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Environment Configuration

**Backend (create `backend/.env`):**
```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
MONGODB_URI=mongodb://localhost:27017/chatbot
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
OPENAI_API_KEY=your-openai-api-key-here
```

**Frontend (create `frontend/.env.local`):**
```env
BACKEND_URL=http://localhost:3001
```

### 3. Start the Application

**Terminal 1 - Start Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Start Frontend:**
```bash
cd frontend
npm run dev
```

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001

## 📱 Usage

1. **Register**: Create a new account with name, email, and password
2. **Login**: Sign in with your credentials
3. **Chat**: Start chatting with the AI assistant
4. **History**: Your conversations are automatically saved
5. **Clear**: Use the trash icon to clear chat history
6. **Logout**: Sign out using the navigation menu

## 🔧 Development

### Frontend Development

```bash
cd frontend
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Backend Development

```bash
cd backend
npm run dev      # Start with nodemon
npm start        # Start production server
```

## 🛠️ API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)

### Chat
- `POST /api/chat/message` - Send message to AI (protected)
- `GET /api/chat/conversations` - Get user conversations (protected)
- `GET /api/chat/conversations/:id` - Get specific conversation (protected)
- `DELETE /api/chat/conversations/:id` - Delete conversation (protected)
- `DELETE /api/chat/conversations` - Clear all conversations (protected)

### Health
- `GET /api/health` - Server health check

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt with salt rounds
- **Rate Limiting**: Prevents API abuse
- **Input Validation**: Joi schema validation
- **Security Headers**: Helmet.js for security headers
- **CORS Protection**: Configured for specific origins
- **Environment Variables**: Sensitive data protection

## 🌐 Deployment

### Environment Variables for Production

**Backend:**
```env
NODE_ENV=production
PORT=3001
FRONTEND_URL=https://your-frontend-domain.com
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/chatbot
JWT_SECRET=your-super-secure-production-jwt-secret
OPENAI_API_KEY=your-openai-api-key
```

**Frontend:**
```env
BACKEND_URL=https://your-backend-domain.com
```

### Deployment Options

#### Vercel (Frontend) + Railway/Heroku (Backend)
1. Deploy backend to Railway/Heroku
2. Deploy frontend to Vercel
3. Update environment variables

#### Docker Deployment
```bash
# Backend Dockerfile example
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3001
CMD ["npm", "start"]

# Frontend Dockerfile example
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

## 🛠️ Technology Stack

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Heroicons** - Icons

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **OpenAI API** - AI responses
- **Joi** - Validation
- **Helmet** - Security

## 📝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For issues and support:
1. Check the documentation
2. Look for similar issues in the repository
3. Create a new issue with detailed information

## 🔮 Future Enhancements

- Message export functionality
- Conversation search
- File upload support
- Voice messages
- Multiple AI model support
- Admin dashboard
- Message reactions
- Conversation sharing

---

Built with ❤️ using Next.js and Node.js
