# Request Header Parser Microservice

## Overview
This is a freeCodeCamp API project - a Request Header Parser Microservice built with Node.js and Express.js. The application provides an API endpoint that parses HTTP request headers and returns information about the client's IP address, preferred language, and user agent (software).

## Project Status
- **Status**: Fully functional and ready for deployment
- **Last Updated**: November 12, 2025
- **Setup**: Configured for Replit environment

## Features
- **Main Endpoint**: `/api/whoami` - Returns JSON with client information
  - `ipaddress`: Client's IP address
  - `language`: Accept-Language header (preferred language)
  - `software`: User-Agent header (browser/software info)
- **Test Endpoint**: `/api/hello` - Simple test endpoint returning greeting
- **Frontend**: HTML page with usage examples and documentation

## Project Architecture

### Technology Stack
- **Runtime**: Node.js 20.x
- **Framework**: Express.js 4.x
- **Dependencies**:
  - `express`: Web framework
  - `cors`: Cross-origin resource sharing
  - `dotenv`: Environment variable management

### File Structure
```
/
├── index.js              # Main application server
├── package.json          # Dependencies and scripts
├── views/
│   └── index.html       # Frontend documentation page
├── public/
│   └── style.css        # Styles for frontend
├── .gitignore           # Git ignore configuration
└── README.md            # Project documentation
```

### Server Configuration
- **Port**: 5000 (configurable via `PORT` environment variable)
- **Host**: 0.0.0.0 (for Replit proxy compatibility)
- **Proxy Trust**: Enabled to correctly parse client IP behind Replit's proxy

## API Endpoints

### GET /api/whoami
Returns JSON object with request header information:
```json
{
  "ipaddress": "client.ip.address.here",
  "language": "en-US,en;q=0.9",
  "software": "Mozilla/5.0 ..."
}
```

### GET /api/hello
Test endpoint that returns:
```json
{
  "greeting": "hello API"
}
```

## Recent Changes
- **November 12, 2025**: Initial setup for Replit
  - Implemented `/api/whoami` endpoint with header parsing
  - Configured server to run on port 5000 with host 0.0.0.0
  - Added proxy trust configuration for correct IP detection
  - Set up workflow for automatic deployment
  - Configured deployment settings for autoscale

## Development

### Running Locally
The workflow automatically runs:
```bash
npm install && npm start
```

### Environment Variables
- `PORT`: Server port (default: 5000)
- `HOST`: Server host (default: 0.0.0.0)

## Deployment
- **Type**: Autoscale deployment
- **Command**: `npm start`
- **Port**: 5000

## Testing with freeCodeCamp
This project is designed to pass the following freeCodeCamp tests:
1. ✅ Provide your own project (not example URL)
2. ✅ `/api/whoami` returns JSON with IP address in `ipaddress` key
3. ✅ `/api/whoami` returns JSON with preferred language in `language` key
4. ✅ `/api/whoami` returns JSON with software in `software` key

## Credits
- Original boilerplate by [freeCodeCamp](https://www.freecodecamp.org)
- Project: [Request Header Parser Microservice](https://www.freecodecamp.org/learn/apis-and-microservices/apis-and-microservices-projects/request-header-parser-microservice)
