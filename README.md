# Veterans Resource Platform

A comprehensive platform connecting former service members with essential healthcare services, appointments, and resources.

## 🎯 Features

- **User Authentication**: Secure registration and login for veterans
- **Healthcare Provider Directory**: Search and filter VA facilities and community providers
- **Appointment Management**: Schedule, view, and manage healthcare appointments
- **Resource Library**: Access guides, tools, and support resources
- **Profile Management**: Maintain personal and service information
- **Crisis Support**: Quick access to Veterans Crisis Line
- **Responsive Design**: Mobile-friendly interface

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Express Validator** for input validation

### Frontend
- **React** 18
- **React Router** for navigation
- **Axios** for API calls
- **Tailwind CSS** for styling
- **React Icons** for UI icons
- **React Toastify** for notifications

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher)
- **MongoDB** (v5 or higher)
- **npm** or **yarn**

## 🚀 Getting Started

### 1. Clone the Repository

```bash
cd veterans-resource-platform
```

### 2. Environment Setup

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Update the `.env` file with your configuration:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/veterans-platform

# JWT Secret (change this to a secure random string)
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRE=7d

# Email Configuration (for password reset, optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-email-password
EMAIL_FROM=noreply@veteransplatform.com

# Frontend URL
CLIENT_URL=http://localhost:3000
```

### 3. Install Dependencies

Install backend dependencies:
```bash
npm install
```

Install frontend dependencies:
```bash
cd client
npm install
cd ..
```

Or install all at once:
```bash
npm run install-all
```

### 4. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# On macOS/Linux
sudo systemctl start mongod

# On Windows
net start MongoDB
```

Or use MongoDB Atlas (cloud):
- Create a free account at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
- Update `MONGODB_URI` in `.env` with your Atlas connection string

### 5. Run the Application

**Development Mode** (runs both backend and frontend):
```bash
npm run dev
```

**Backend Only**:
```bash
npm run server
```

**Frontend Only**:
```bash
npm run client
```

**Production Build**:
```bash
# Build frontend
npm run build

# Start server
npm start
```

## 📁 Project Structure

```
veterans-resource-platform/
├── client/                    # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── context/          # React context (Auth)
│   │   ├── pages/            # Page components
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                    # Express backend
│   ├── config/               # Configuration files
│   ├── controllers/          # Route controllers
│   ├── middleware/           # Custom middleware
│   ├── models/               # Mongoose models
│   ├── routes/               # API routes
│   └── index.js              # Server entry point
├── .env.example              # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new veteran
- `POST /api/auth/login` - Login veteran
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/update-profile` - Update user profile
- `PUT /api/auth/change-password` - Change password

### Healthcare Providers
- `GET /api/providers` - Get all providers (with filters)
- `GET /api/providers/:id` - Get single provider
- `GET /api/providers/search/nearby` - Search nearby providers
- `POST /api/providers/:id/review` - Add review to provider

### Appointments
- `GET /api/appointments` - Get user's appointments
- `GET /api/appointments/:id` - Get single appointment
- `POST /api/appointments` - Create appointment
- `PUT /api/appointments/:id` - Update appointment
- `PUT /api/appointments/:id/cancel` - Cancel appointment
- `GET /api/appointments/filter/upcoming` - Get upcoming appointments

### Resources
- `GET /api/resources` - Get all resources
- `GET /api/resources/:id` - Get single resource
- `GET /api/resources/category/:category` - Get resources by category
- `GET /api/resources/search/query` - Search resources
- `POST /api/resources/:id/helpful` - Mark resource as helpful

## 🎨 Frontend Pages

- **Home** (`/`) - Landing page with platform overview
- **Login** (`/login`) - User authentication
- **Register** (`/register`) - New user registration
- **Dashboard** (`/dashboard`) - User dashboard (protected)
- **Providers** (`/providers`) - Healthcare provider directory
- **Provider Detail** (`/providers/:id`) - Individual provider details
- **Appointments** (`/appointments`) - Appointment management (protected)
- **Resources** (`/resources`) - Resource library
- **Profile** (`/profile`) - User profile management (protected)

## 🔒 Security Features

- Password hashing with bcryptjs
- JWT-based authentication
- Protected API routes
- Input validation and sanitization
- CORS configuration
- Helmet.js for HTTP headers security
- MongoDB injection prevention

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test
```

## 📝 Seeding Sample Data

To seed the database with sample data for testing:

```bash
# Create a seed script (example)
node server/seed.js
```

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/Render)

1. Set environment variables on your hosting platform
2. Ensure MongoDB Atlas is configured
3. Deploy using Git or CLI tools

### Frontend Deployment (Vercel/Netlify)

1. Build the production bundle:
   ```bash
   cd client
   npm run build
   ```
2. Deploy the `build` folder
3. Set environment variables for API URL

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

### Veterans Crisis Line
- **Call**: 988 then Press 1
- **Text**: 838255
- **Chat**: [veteranscrisisline.net](https://www.veteranscrisisline.net/)

### Platform Support
For technical support or questions about the platform:
- Email: support@veteransplatform.com
- Phone: 1-800-VETERANS

## 🙏 Acknowledgments

- Built with ❤️ for our veterans
- Special thanks to all who served
- VA healthcare resources and documentation

## 📞 Contact

Project Link: [https://github.com/yourusername/veterans-resource-platform](https://github.com/yourusername/veterans-resource-platform)

---

**Serving those who served our nation.** 🇺🇸
