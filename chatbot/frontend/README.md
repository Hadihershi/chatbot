# Frontend - AI Chatbot

Next.js frontend application for the AI Chatbot project.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

### Environment Variables

Create `.env.local` file:

```env
BACKEND_URL=http://localhost:3001
```

## 📁 Project Structure

```
frontend/
├── app/                    # Next.js 13+ App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── login/page.tsx     # Login page
│   └── register/page.tsx  # Register page
├── components/            # Reusable components
│   ├── ChatInterface.tsx  # Main chat component
│   ├── Message.tsx        # Individual message
│   └── Navbar.tsx         # Navigation bar
├── public/               # Static assets
└── ...config files
```

## 🎨 Styling

- **Tailwind CSS** for utility-first styling
- **Custom CSS classes** defined in `globals.css`
- **Responsive design** with mobile-first approach
- **Clean, modern UI** with proper spacing and typography

## 🔧 Key Components

### ChatInterface
- Main chat functionality
- Message history management
- Real-time message exchange
- localStorage persistence
- Loading states and error handling

### Message
- Individual message display
- User vs Bot message styling
- Timestamp formatting
- Responsive layout

### Navbar
- User authentication status
- Logout functionality
- Mobile-responsive menu
- User welcome message

## 🔐 Authentication

- JWT token storage in localStorage
- Automatic redirect for unauthenticated users
- Token validation on protected routes
- Persistent login state

## 💾 Data Persistence

- **localStorage** for chat history
- **User session** management
- **Auto-save** on new messages
- **Clear history** functionality

## 🎯 Features

- Real-time chat interface
- Persistent conversation history
- User authentication
- Responsive design
- Loading indicators
- Error handling
- Toast notifications
- Clear chat functionality

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🌐 Deployment

### Vercel (Recommended)

```bash
# Build the project
npm run build

# Deploy to Vercel
vercel --prod
```

### Environment Variables for Production

```env
BACKEND_URL=https://your-backend-url.com
```

## 🔍 Key Dependencies

- **next**: React framework
- **react**: UI library
- **typescript**: Type safety
- **tailwindcss**: CSS framework
- **axios**: HTTP client
- **react-hot-toast**: Notifications
- **@heroicons/react**: Icons
- **date-fns**: Date formatting

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🛠️ Development Notes

- Uses Next.js 13+ App Router
- TypeScript for type safety
- ESLint for code quality
- Tailwind CSS for styling
- Component-based architecture
- Custom hooks for state management

## 🚨 Common Issues

### Build Errors
- Ensure all dependencies are installed
- Check TypeScript errors
- Verify environment variables

### API Connection Issues
- Check BACKEND_URL in environment
- Ensure backend server is running
- Verify CORS configuration

### Authentication Issues
- Clear localStorage if needed
- Check JWT token validity
- Verify backend authentication

## 🔮 Future Improvements

- Message search functionality
- File upload support
- Message export
- Dark mode toggle
- Voice messages
- Message reactions
