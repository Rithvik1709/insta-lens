# InstaLens - AI-Powered Product Discovery from Instagram Reels

Find products from Instagram reels using AI vision, similar to Google Lens.

## Features
- 🎥 Extract frames from Instagram reels
- 🔍 AI-powered object detection and recognition
- 🛍️ Product search and matching
- 🔗 Direct product links and recommendations

## Tech Stack
- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: FastAPI (Python), OpenAI Vision API
- **Video Processing**: yt-dlp, OpenCV
- **Product Search**: Google Custom Search API / Shopping APIs

## Setup

### Backend
```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
uvicorn main:app --reload
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Environment Variables
Create `.env` files in both frontend and backend directories:

**Backend (.env)**:
```
OPENAI_API_KEY=your_key
GOOGLE_API_KEY=your_key
GOOGLE_CSE_ID=your_cse_id
```

**Frontend (.env.local)**:
```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Usage
1. Paste an Instagram reel URL
2. Describe what you're looking for (e.g., "find the dress", "shoes", "sunglasses")
3. Get product matches with purchase links
