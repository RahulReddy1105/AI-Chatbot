# Health Chatbot Backend

Python Flask backend for the AI-powered health and wellbeing chatbot.

## Features

- **Flask REST API**: RESTful endpoints for chatbot functionality
- **Google Gemini AI Integration**: Uses Gemini AI for intelligent responses
- **Multi-language Support**: Supports English, Telugu, Hindi, and Tamil
- **CORS Support**: Configured for frontend integration
- **Error Handling**: Comprehensive error handling and fallback responses
- **Health Check**: Built-in health check endpoint

## API Endpoints

### POST /api/chat
Send a message to the chatbot and get an AI response.

**Request Body:**
```json
{
  "message": "How can I improve my sleep?",
  "language": "en"
}
```

**Response:**
```json
{
  "response": "Here are some tips to improve your sleep quality...",
  "language": "en"
}
```

### POST /api/suggestions
Get follow-up suggestions based on a user message.

**Request Body:**
```json
{
  "message": "I'm feeling stressed",
  "language": "en"
}
```

**Response:**
```json
{
  "suggestions": [
    "What stress management techniques work for you?",
    "How long have you been feeling this way?",
    "Are you getting enough sleep?",
    "Have you tried meditation or deep breathing?"
  ],
  "language": "en"
}
```

### GET /api/health
Health check endpoint.

**Response:**
```json
{
  "status": "healthy",
  "message": "Backend is running"
}
```

## Setup Instructions

1. **Install Python Dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Set Environment Variables:**
   Create a `.env` file in the backend directory with:
   ```
   FLASK_DEBUG=True
   SECRET_KEY=your-secret-key-change-this-in-production
   GEMINI_API_KEY=AIzaSyC_Zp_ODxOeogCU-fVeDQT3lHsxDCGkV7Y
   HOST=0.0.0.0
   PORT=5000
   LOG_LEVEL=INFO
   RATELIMIT_ENABLED=False
   ```

3. **Run the Backend:**
   ```bash
   python run.py
   ```
   or
   ```bash
   python app.py
   ```

## Supported Languages

- **English (en)**: Default language
- **Telugu (te)**: తెలుగు
- **Hindi (hi)**: हिंदी
- **Tamil (ta)**: தமிழ்

## Error Handling

The backend includes comprehensive error handling:
- API failures fall back to predefined responses
- Invalid requests return appropriate HTTP status codes
- All errors are logged for debugging

## Development

- **Debug Mode**: Set `FLASK_DEBUG=True` for development
- **Port**: Default port is 5000, configurable via `PORT` environment variable
- **CORS**: Configured to allow requests from frontend development servers

## Production Deployment

For production deployment:
1. Set `FLASK_DEBUG=False`
2. Use a production WSGI server like Gunicorn
3. Configure proper CORS origins
4. Set a strong `SECRET_KEY`
5. Use environment variables for sensitive data
