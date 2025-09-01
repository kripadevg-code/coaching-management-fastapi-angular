# Coaching Management App

A full-stack web application for managing coaching centers, built with Angular frontend, FastAPI backend, and MongoDB database.

## 🚀 Features

- **Student Management**: Add, edit, and track student information
- **Teacher Management**: Manage teacher profiles and assignments
- **Course Management**: Create and organize courses and batches
- **Attendance Tracking**: Monitor student attendance
- **Fee Management**: Handle fee collection and tracking
- **Exam Management**: Schedule and manage exams
- **Dashboard**: Overview of key metrics and activities
- **Authentication**: Secure JWT-based authentication
- **Real-time Updates**: WebSocket support for live updates

## 🛠️ Tech Stack

### Backend
- **FastAPI** - Modern Python web framework
- **MongoDB** - NoSQL database with Motor async driver
- **Beanie** - Async ODM for MongoDB
- **JWT** - JSON Web Token authentication
- **Uvicorn** - ASGI server

### Frontend
- **Angular** - TypeScript-based web framework
- **CoreUI** - Bootstrap-based UI components
- **Bootstrap 5** - CSS framework
- **TailwindCSS** - Utility-first CSS framework

## 📋 Prerequisites

- **Python 3.8+**
- **Node.js 16+**
- **MongoDB 4.4+**
- **Git**

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd CoachingMangementApp
```

### 2. Backend Setup

#### Install Python Dependencies

```bash
# Create virtual environment (recommended)
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# OR using Poetry (recommended)
poetry install
```

#### Environment Configuration

Copy `.env.example` to `.env` and update values:

```bash
cp .env.example .env
```

Then edit `.env` with your actual values:

```env
MONGODB_URL=mongodb://localhost:27017/coaching_db
JWT_SECRET=your-super-secret-jwt-key-here
ENVIRONMENT=development
```

**⚠️ Security Note**: Never commit the `.env` file to version control. Generate a strong JWT secret key.

### 3. Frontend Setup

```bash
cd frontend
npm install
```

### 4. Database Setup

Ensure MongoDB is running on your system:

```bash
# macOS (using Homebrew)
brew services start mongodb-community

# Ubuntu/Debian
sudo systemctl start mongod

# Windows
net start MongoDB
```

## 🚀 Running the Application

### Development Mode

#### Start Backend Server

```bash
# From root directory (activate virtual environment first)
source venv/bin/activate
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at: `http://localhost:8000`
API Documentation: `http://localhost:8000/docs`

#### Start Frontend Server

```bash
cd frontend
ng serve
```

The frontend will be available at: `http://localhost:4200`

### Production Mode (Docker)

#### Using Docker Compose

```bash
# Build and start all services
docker-compose up --build

# Run in background
docker-compose up -d --build
```

#### Production Docker Compose

```bash
docker-compose -f docker-compose.prod.yml up --build
```

## 📁 Project Structure

```
CoachingMangementApp/
├── auth/                   # Authentication utilities
├── frontend/              # Angular frontend application
│   ├── src/
│   │   ├── app/          # Angular components and services
│   │   ├── assets/       # Static assets
│   │   └── environments/ # Environment configurations
├── middleware/            # FastAPI middleware
├── models/               # Database models (Beanie/Pydantic)
├── routes/               # API route handlers
├── scripts/              # Deployment and utility scripts
├── tests/                # Test files
├── utils/                # Utility functions
├── .env                  # Environment variables (create this)
├── main.py              # FastAPI application entry point
├── config.py            # Application configuration
└── requirements.txt     # Python dependencies
```

## 🔐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `MONGODB_URL` | MongoDB connection string | `mongodb://localhost:27017/coaching_db` |
| `JWT_SECRET` | Secret key for JWT tokens | Required |
| `ENVIRONMENT` | Application environment | `development` |

## 📚 API Documentation

Once the backend is running, visit:
- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

## 🧪 Testing

### Backend Tests

```bash
# Activate virtual environment first
source venv/bin/activate

# Run all tests
pytest

# Run with coverage
pytest --cov=.

# Run specific test file
pytest tests/test_teachers.py
```

### Frontend Tests

```bash
cd frontend
ng test
```

## 🚢 Deployment

### Using Docker

1. Build the images:
```bash
docker-compose -f docker-compose.prod.yml build
```

2. Deploy:
```bash
docker-compose -f docker-compose.prod.yml up -d
```

### Manual Deployment

1. Set environment variables for production
2. Build the frontend:
```bash
cd frontend
ng build --configuration=production
```

3. Start the backend with a production ASGI server:
```bash
uvicorn main:app --host 0.0.0.0 --port 8000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check the `MONGODB_URL` in `.env`

2. **JWT Token Issues**
   - Verify `JWT_SECRET` is set in `.env`
   - Ensure the secret is sufficiently complex

3. **Frontend Build Errors**
   - Clear node_modules: `rm -rf node_modules && npm install`
   - Check Node.js version compatibility

4. **Port Already in Use**
   - Backend: Change port in uvicorn command
   - Frontend: Use `ng serve --port 4201`

5. **Python Environment Issues (macOS)**
   - Use virtual environment: `python3 -m venv venv && source venv/bin/activate`
   - Avoid system-wide pip installs

### Getting Help

- Check the API documentation at `/docs`
- Review the console logs for error details
- Ensure all dependencies are installed correctly

## 📞 Support

For support and questions, please open an issue in the repository.