# 🎬 Cinema Booking App

A modern, responsive cinema ticket booking application built with React, TypeScript, and Tailwind CSS. This application allows users to book movie tickets online, select seats, and receive QR codes for theater entry.

## ✨ Features

### Core Functionality
- 🎟️ **Online Booking**: Authenticated users can book tickets with seat selection
- 📱 **QR Code Generation**: Automatic QR code generation for each booking
- 🔒 **Real-time Seat Locking**: Selected seats are immediately locked
- 💼 **Offline Booking Support**: Cashier functionality for walk-in customers
- ✅ **Ticket Validation**: QR code validation at studio entrance

### Authentication
- 👤 User registration and login
- 🔑 JWT-based authentication
- 🌐 Social media SSO integration ready
- 🛡️ Protected routes and session management

### Cinema Management
- 🎭 5 studios with 20 seats each
- ⏱️ Real-time seat availability
- 🪑 Interactive seat selection interface
- 📊 Studio information and capacity display

### User Experience
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- 🎨 **Modern UI**: Clean, attractive interface with Tailwind CSS
- ⚛️ **Atomic Design**: Consistent, maintainable component architecture
- 🔒 **Type Safety**: Full TypeScript implementation

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling framework
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **Axios** - HTTP client

### Backend Integration
- **Go Microservices** - Backend API
- **JWT Authentication** - Secure token-based auth
- **RESTful API** - Clean API design
- **PostgreSQL** - Database

## 📁 Project Structure (Atomic Design)

```
src/
├── components/
│   ├── elements/           # Basic UI components
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Loader/
│   │   └── QRCode/
│   ├── blocks/             # Component combinations
│   │   ├── LoginForm/
│   │   ├── RegisterForm/
│   │   └── SeatSelector/
│   ├── features/           # Complex components
│   │   ├── Header/
│   │   ├── StudioCard/
│   │   └── BookingSummary/
│   ├── layouts/            # Layout components
│   │   ├── AuthLayout/
│   │   └── MainLayout/
│   └── pages/              # Page components
│       ├── Login/
│       ├── Register/
│       ├── Home/
│       ├── Booking/
│       └── MyBookings/
├── store/                  # Redux store
│   ├── slices/
│   │   ├── authSlice.ts
│   │   ├── cinemaSlice.ts
│   │   └── bookingSlice.ts
│   └── index.ts
├── services/               # API services
│   ├── api.ts
│   ├── authService.ts
│   ├── cinemaService.ts
│   └── bookingService.ts
├── types/                  # TypeScript definitions
│   └── index.ts
└── utils/                  # Utilities and constants
    └── constants.ts
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn
- Backend API running (see backend setup)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd cinema-booking-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```

Edit `.env` file:
```env
VITE_API_BASE_URL=http://localhost:3000/api
```

4. **Start the development server**
```bash
npm run dev
```

5. **Open your browser**

Navigate to `http://localhost:5173`

## 📜 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint

# Additional utilities
npm run tailwind:build  # Build Tailwind CSS
npm run tailwind:watch  # Watch Tailwind CSS changes
```

## 📖 Usage Guide

### For Users

1. **Register/Login**: Create an account or login with existing credentials
2. **Browse Studios**: View available studios and their capacities
3. **Select Seats**: Choose from available seats with visual interface
4. **Confirm Booking**: Review selection and confirm booking
5. **Receive QR Code**: Get instant QR code for theater entry
6. **Manage Bookings**: View all current and past bookings

### For Cashiers

1. **Offline Booking**: Create bookings for walk-in customers
2. **Customer Information**: Collect customer name and email
3. **Seat Selection**: Choose available seats for customers
4. **QR Code Generation**: Generate entry QR codes instantly

## 🔌 API Integration

The frontend integrates with these backend endpoints:

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify` - Token verification

### Cinema Management
- `GET /api/cinema/studios` - Get all studios
- `GET /api/cinema/studios/:id/seats` - Get studio seats

### Booking
- `POST /api/booking/online` - Create online booking
- `POST /api/booking/offline` - Create offline booking
- `POST /api/booking/validate` - Validate QR code
- `GET /api/booking/my-bookings` - Get user bookings

## 🎨 Design System

### Color Palette
- **Primary**: Blue
- **Success**: Green
- **Warning**: Yellow
- **Error**: Red
- **Neutral**: Gray

### Typography
- **Font Family**: Inter
- **Headings**: Bold weights (600-700)
- **Body**: Regular weight (400)

### Components
- **Buttons**: Multiple variants (primary, secondary, outline)
- **Cards**: Consistent shadow and border radius
- **Forms**: Unified input styling with validation
- **Layout**: Responsive grid system

### Responsive Breakpoints
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔒 Security Features

- JWT token authentication
- Protected routes
- Input validation
- XSS protection
- Secure HTTP headers
- CORS configuration

## 🧪 Testing

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## 📦 Build & Deployment

### Production Build
```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory, ready for deployment to any static hosting service.

### Deployment Options
- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop `dist` folder
- **AWS S3**: Upload `dist` contents to S3 bucket
- **Docker**: Use provided Dockerfile

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Development Guidelines
- Follow Atomic Design principles
- Use TypeScript for all new components
- Write tests for new features
- Ensure responsive design
- Follow existing code style

## 🐛 Troubleshooting

### Common Issues

**Tailwind CSS not working:**
- Ensure PostCSS is configured
- Check `tailwind.config.js` content paths
- Verify CSS import in `main.tsx`

**API connection errors:**
- Confirm backend services are running
- Check `VITE_API_BASE_URL` in environment variables
- Verify CORS configuration in backend

**Build errors:**
- Clear node_modules: `rm -rf node_modules && npm install`
- Check TypeScript errors: `npx tsc --noEmit`

## 👨‍💻 Author

**Egy Chandra Legita** - Frontend Engineer

## 📄 License

This project is licensed under the MIT License.

---

Made with ❤️ by Egy Chandra Legita