# Quick Setup Guide

Get your AI Chatbot up and running in minutes!

## 🎯 Prerequisites

Before you start, make sure you have:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [MongoDB](https://www.mongodb.com/) (local installation or [MongoDB Atlas](https://www.mongodb.com/atlas) account)
- [OpenAI API Key](https://platform.openai.com/api-keys)

## 🚀 Step-by-Step Setup

### 1. Install Dependencies

```bash
# Navigate to backend and install dependencies
cd backend
npm install

# Navigate to frontend and install dependencies
cd ../frontend
npm install
```

### 2. Set Up MongoDB

**Option A: Local MongoDB**
```bash
# Install MongoDB locally and start it
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string

### 3. Get OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (you'll need it for environment setup)

### 4. Configure Environment Variables

**Backend Environment (`backend/.env`)**
```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
MONGODB_URI=mongodb://localhost:27017/chatbot
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
OPENAI_API_KEY=your-openai-api-key-here
```

**Frontend Environment (`frontend/.env.local`)**
```env
BACKEND_URL=http://localhost:3001
```

**⚠️ Important:** Replace the placeholder values with your actual credentials!

### 5. Start the Application

Open **two terminal windows**:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 6. Access Your Chatbot

- Open your browser and go to: **http://localhost:3000**
- Create a new account using the register form
- Start chatting with your AI assistant!

## ✅ Verification Checklist

Make sure everything is working:

- [ ] Backend server starts without errors (port 3001)
- [ ] Frontend development server starts (port 3000)
- [ ] MongoDB connection is established
- [ ] You can register a new user
- [ ] You can log in successfully
- [ ] You can send messages and receive AI responses
- [ ] Chat history persists when you refresh the page

## 🛠️ Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify your `.env` file exists and has correct values
- Make sure port 3001 isn't already in use

### Frontend won't connect to backend
- Ensure backend is running on port 3001
- Check `BACKEND_URL` in frontend `.env.local`
- Verify CORS settings allow your frontend URL

### AI not responding
- Verify your OpenAI API key is correct and has credits
- Check the backend logs for OpenAI API errors
- Ensure you have internet connection

### Authentication issues
- Clear browser localStorage
- Check JWT_SECRET in backend `.env`
- Verify MongoDB connection

## 📞 Getting Help

If you encounter issues:

1. Check the detailed README files in `/frontend` and `/backend` directories
2. Review the error messages in terminal/browser console
3. Ensure all environment variables are correctly set
4. Verify all dependencies are installed

## 🎉 What's Next?

Once everything is working:

- Customize the AI personality by modifying the system message in `backend/routes/chat.js`
- Add your own styling by editing the Tailwind classes
- Deploy to production using the deployment guides in the README files
- Explore additional features and enhancements

---

**Happy Chatting! 🤖💬**
