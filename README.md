# BFHL REST API

A production-ready REST API built with Node.js and Express that handles various mathematical operations and AI queries.

## Features

- ✅ **POST /bfhl** - Handles multiple operations:
  - Fibonacci series generation
  - Prime number filtering
  - LCM (Least Common Multiple) calculation
  - HCF (Highest Common Factor) calculation
  - AI-powered question answering (Gemini/OpenAI)
- ✅ **GET /health** - Health check endpoint
- ✅ Input validation and error handling
- ✅ Security best practices
- ✅ Environment-based configuration
- ✅ Clean, modular code structure

## Tech Stack

- **Node.js** (v18+)
- **Express.js** - Web framework
- **express-validator** - Input validation
- **@google/generative-ai** - Google Gemini integration
- **axios** - HTTP client for OpenAI
- **dotenv** - Environment variable management
- **cors** - Cross-origin resource sharing

## Project Structure

```
/
├── src/
│   ├── controllers/       # Request handlers
│   │   └── bfhlController.js
│   ├── services/          # Business logic
│   │   ├── fibonacciService.js
│   │   ├── primeService.js
│   │   ├── lcmService.js
│   │   ├── hcfService.js
│   │   └── aiService.js
│   ├── middleware/        # Middleware functions
│   │   ├── validator.js
│   │   └── errorHandler.js
│   ├── routes/            # Route definitions
│   │   └── bfhlRoutes.js
│   ├── utils/             # Utility functions
│   │   └── response.js
│   └── app.js             # Main application file
├── .env.example           # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## Setup Instructions

### 1. Clone/Download the Project

```bash
cd Navraz
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your configuration:

```env
PORT=3000
NODE_ENV=production
GEMINI_API_KEY=your_gemini_api_key_here
OPENAI_API_KEY=your_openai_api_key_here
AI_PROVIDER=gemini
OFFICIAL_EMAIL=your.email@chitkara.edu.in
```

**Getting API Keys:**
- **Google Gemini**: Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
- **OpenAI**: Get your API key from [OpenAI Platform](https://platform.openai.com/api-keys)

### 4. Run the Application

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in `.env`).

## API Documentation

### Base URL

```
http://localhost:3000
```

### Endpoints

#### 1. POST /bfhl

Performs operations based on the request body. The request body must contain **exactly one** of the following keys.

**Request Format:**
```json
{
  "fibonacci": <integer> | "prime": [<integers>] | "lcm": [<integers>] | "hcf": [<integers>] | "AI": "<string>"
}
```

**Success Response (200):**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": <result>
}
```

**Error Response (400/500):**
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "Error message"
}
```

#### Operation Examples

##### Fibonacci
**Request:**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"fibonacci": 10}'
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [0, 1, 1, 2, 3, 5, 8]
}
```

##### Prime Numbers
**Request:**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"prime": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]}'
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": [2, 3, 5, 7, 11, 13]
}
```

##### LCM (Least Common Multiple)
**Request:**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"lcm": [12, 18, 24]}'
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 72
}
```

##### HCF (Highest Common Factor)
**Request:**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"hcf": [48, 60, 72]}'
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": 12
}
```

##### AI Question
**Request:**
```bash
curl -X POST http://localhost:3000/bfhl \
  -H "Content-Type: application/json" \
  -d '{"AI": "What is the capital of France?"}'
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in",
  "data": "paris"
}
```

#### 2. GET /health

Health check endpoint to verify the API is running.

**Request:**
```bash
curl http://localhost:3000/health
```

**Response:**
```json
{
  "is_success": true,
  "official_email": "your.email@chitkara.edu.in"
}
```

## Error Handling

The API returns appropriate HTTP status codes:

- **200** - Success
- **400** - Bad Request (validation errors, invalid input)
- **404** - Not Found (invalid route)
- **500** - Internal Server Error
- **502** - Bad Gateway (AI API errors)

All error responses follow the format:
```json
{
  "is_success": false,
  "official_email": "your.email@chitkara.edu.in",
  "error": "Error message"
}
```

## Deployment

### Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Add environment variables in Vercel dashboard:
   - `GEMINI_API_KEY` or `OPENAI_API_KEY`
   - `AI_PROVIDER` (gemini or openai)
   - `OFFICIAL_EMAIL`
   - `NODE_ENV=production`

**Note:** You may need to create a `vercel.json` configuration file:

```json
{
  "version": 2,
  "builds": [
    {
      "src": "src/app.js",
      "use": "@vercel/node"
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "src/app.js"
    }
  ]
}
```

### Render

1. Connect your GitHub repository to Render
2. Create a new Web Service
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Add environment variables in Render dashboard

### Railway

1. Connect your GitHub repository to Railway
2. Railway will auto-detect Node.js
3. Add environment variables in Railway dashboard
4. Deploy automatically on push

### Environment Variables for Deployment

Make sure to set these in your deployment platform:

```env
PORT=3000 (or auto-assigned)
NODE_ENV=production
GEMINI_API_KEY=your_key
OPENAI_API_KEY=your_key (optional)
AI_PROVIDER=gemini
OFFICIAL_EMAIL=your.email@chitkara.edu.in
```

## Security Features

- ✅ Input validation using express-validator
- ✅ Environment variables for sensitive data
- ✅ CORS enabled for cross-origin requests
- ✅ Error handling without exposing internal details
- ✅ Request body size limits (Express default)
- ✅ No sensitive data in error messages

## Testing

You can test the API using:

1. **cURL** (examples provided above)
2. **Postman** - Import the requests
3. **Thunder Client** (VS Code extension)
4. **HTTPie**:
```bash
http POST localhost:3000/bfhl fibonacci:=10
```

## Notes

- The API accepts **exactly one** key in the request body for `/bfhl` endpoint
- All array inputs must contain integers only
- Fibonacci input must be a non-negative integer
- AI responses are forced to return a single word
- The `official_email` field is configurable via `OFFICIAL_EMAIL` environment variable

## License

ISC

## Support

For issues or questions, please check the error messages in the API responses for detailed information.

