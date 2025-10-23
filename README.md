# FitLife - Complete Fitness Application

A comprehensive fitness application built with Node.js, Express, MongoDB, and Pug templates. Features yoga sessions, workout plans, diet recommendations, healthy recipes, and wellness tips.

## 🚀 Features

- **User Authentication**: JWT-based authentication with role-based access control
- **Yoga Sessions**: Various yoga styles with guided practices
- **Workout Plans**: Comprehensive workout routines for all fitness levels
- **Diet Plans**: Personalized nutrition plans by certified nutritionists
- **Healthy Recipes**: Delicious and nutritious recipes with detailed nutrition info
- **Wellness Tips**: Expert advice and motivation for your fitness journey
- **File Uploads**: Image uploads for profiles, recipes, workouts, and more
- **Responsive Design**: Mobile-first design with Bootstrap 5
- **Real-time Features**: Like/dislike, comments, and ratings

## 🛠️ Tech Stack

- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **View Engine**: Pug templates
- **Styling**: Bootstrap 5 + Custom CSS
- **File Upload**: Multer
- **Security**: Helmet, CORS, Rate Limiting
- **Validation**: Express Validator

## 📁 Project Structure

```
fitlife/
├── app.js                 # Main application file
├── package.json           # Dependencies and scripts
├── .env.example          # Environment variables template
│
├── config/               # Configuration files
│   ├── db.js            # Database connection
│   └── env.js           # Environment variables
│
├── routes/              # Route definitions
│   ├── index.js        # Main routes
│   ├── auth.js         # Authentication routes
│   ├── users.js        # User management routes
│   ├── yoga.js         # Yoga session routes
│   ├── workout.js      # Workout plan routes
│   ├── diet.js         # Diet plan routes
│   ├── recipes.js      # Recipe routes
│   └── suggestions.js   # Suggestion routes
│
├── controllers/         # Business logic
│   ├── mainController.js
│   ├── authController.js
│   ├── userController.js
│   ├── yogaController.js
│   ├── workoutController.js
│   ├── dietController.js
│   ├── recipeController.js
│   └── suggestionController.js
│
├── models/              # Mongoose models
│   ├── User.js
│   ├── Yoga.js
│   ├── Workout.js
│   ├── Diet.js
│   ├── Recipe.js
│   └── Suggestion.js
│
├── middleware/          # Custom middleware
│   ├── auth.js         # Authentication middleware
│   ├── roleGuard.js    # Role-based access control
│   └── errorHandler.js # Error handling
│
├── views/              # Pug templates
│   ├── layout.pug     # Main layout
│   ├── index.pug      # Home page
│   ├── login.pug      # Login page
│   ├── register.pug   # Registration page
│   ├── dashboard.pug  # User dashboard
│   ├── yoga.pug       # Yoga sessions
│   ├── workout.pug    # Workout plans
│   ├── diet.pug       # Diet plans
│   ├── recipes.pug    # Recipes
│   ├── suggestions.pug # Tips & advice
│   └── _includes/      # Shared components
│
├── public/             # Static files
│   ├── css/style.css  # Custom styles
│   ├── js/main.js     # Client-side JavaScript
│   └── images/        # Static images
│
└── uploads/            # File uploads
    ├── profiles/      # User avatars
    ├── recipes/       # Recipe images
    ├── workouts/      # Workout images
    ├── yoga/          # Yoga images
    ├── diets/         # Diet images
    ├── suggestions/   # Suggestion images
    └── progress/      # Progress photos
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fitlife
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   NODE_ENV=development
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/fitlife
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRE=7d
   ```

4. **Set up MongoDB**
   - For local MongoDB: Make sure MongoDB is running
   - For MongoDB Atlas: Update `MONGODB_URI` in `.env`

5. **Start the application**
   ```bash
   npm start
   ```

6. **Access the application**
   - Open your browser and go to `http://localhost:3000`
   - Register a new account or use existing credentials

### Development

For development with auto-restart:
```bash
npm run dev
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `3000` |
| `MONGODB_URI` | MongoDB connection string | `mongodb://localhost:27017/fitlife` |
| `JWT_SECRET` | JWT signing secret | `your-super-secret-jwt-key` |
| `JWT_EXPIRE` | JWT expiration time | `7d` |
| `MAX_FILE_SIZE` | Maximum file upload size | `5242880` (5MB) |

### Database Models

- **User**: User accounts with profile information
- **Yoga**: Yoga sessions with poses and instructions
- **Workout**: Workout plans with exercises
- **Diet**: Diet plans with meal recommendations
- **Recipe**: Healthy recipes with nutrition info
- **Suggestion**: Wellness tips and advice

## 🔐 Authentication & Authorization

- **JWT-based authentication** with secure cookie storage
- **Role-based access control** (User/Admin)
- **Password hashing** with bcrypt
- **Rate limiting** for authentication endpoints
- **Input validation** with express-validator

## 📱 API Endpoints

### Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout

### Users
- `GET /users/profile` - Get user profile
- `PUT /users/profile` - Update user profile
- `POST /users/profile/avatar` - Upload avatar

### Yoga Sessions
- `GET /yoga` - Get all yoga sessions
- `GET /yoga/:id` - Get yoga session by ID
- `POST /yoga` - Create yoga session (authenticated)
- `PUT /yoga/:id` - Update yoga session (authenticated)
- `DELETE /yoga/:id` - Delete yoga session (authenticated)

### Workouts
- `GET /workout` - Get all workout plans
- `GET /workout/:id` - Get workout plan by ID
- `POST /workout` - Create workout plan (authenticated)
- `PUT /workout/:id` - Update workout plan (authenticated)
- `DELETE /workout/:id` - Delete workout plan (authenticated)

### Diet Plans
- `GET /diet` - Get all diet plans
- `GET /diet/:id` - Get diet plan by ID
- `POST /diet` - Create diet plan (authenticated)
- `PUT /diet/:id` - Update diet plan (authenticated)
- `DELETE /diet/:id` - Delete diet plan (authenticated)

### Recipes
- `GET /recipes` - Get all recipes
- `GET /recipes/:id` - Get recipe by ID
- `POST /recipes` - Create recipe (authenticated)
- `PUT /recipes/:id` - Update recipe (authenticated)
- `DELETE /recipes/:id` - Delete recipe (authenticated)

### Suggestions
- `GET /suggestions` - Get all suggestions
- `GET /suggestions/:id` - Get suggestion by ID
- `POST /suggestions` - Create suggestion (authenticated)
- `PUT /suggestions/:id` - Update suggestion (authenticated)
- `DELETE /suggestions/:id` - Delete suggestion (authenticated)

## 🎨 Frontend Features

- **Responsive Design**: Mobile-first approach with Bootstrap 5
- **Interactive UI**: Smooth animations and transitions
- **File Upload**: Drag-and-drop image uploads
- **Search & Filter**: Advanced filtering options
- **Pagination**: Efficient data loading
- **Real-time Updates**: AJAX-powered interactions

## 🔒 Security Features

- **Helmet.js**: Security headers
- **CORS**: Cross-origin resource sharing
- **Rate Limiting**: Prevent abuse
- **Input Validation**: Sanitize user inputs
- **File Upload Security**: Type and size restrictions
- **JWT Security**: Secure token handling

## 📊 Performance Optimizations

- **Compression**: Gzip compression for responses
- **Static File Serving**: Optimized static file delivery
- **Database Indexing**: Optimized database queries
- **Image Optimization**: Efficient image handling
- **Caching**: Browser caching for static assets

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run tests with coverage
npm run test:coverage
```

## 🚀 Deployment

### Production Environment

1. **Set production environment variables**
   ```env
   NODE_ENV=production
   PORT=3000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/fitlife
   JWT_SECRET=your-production-secret-key
   ```

2. **Install production dependencies**
   ```bash
   npm install --production
   ```

3. **Start the application**
   ```bash
   npm start
   ```

### Docker Deployment

```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](https://github.com/your-repo/issues) page
2. Create a new issue with detailed information
3. Contact the development team

## 🙏 Acknowledgments

- Bootstrap for the responsive framework
- Font Awesome for the icons
- MongoDB for the database
- Express.js community for the excellent framework
- All contributors who helped make this project possible

---

**FitLife** - Transform your fitness journey with our comprehensive platform! 💪
# TEAMPROJECT1
