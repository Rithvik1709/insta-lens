from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import os
from dotenv import load_dotenv
from services.video_processor import VideoProcessor
from services.vision_analyzer import VisionAnalyzer
from services.product_search import ProductSearcher

load_dotenv()

app = FastAPI(title="InstaLens API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

video_processor = VideoProcessor()
vision_analyzer = VisionAnalyzer(api_key=os.getenv("OPENAI_API_KEY"))
product_searcher = ProductSearcher(
    google_api_key=os.getenv("GOOGLE_API_KEY"),
    cse_id=os.getenv("GOOGLE_CSE_ID")
)


class AnalyzeRequest(BaseModel):
    reel_url: str
    query: str


class ProductResult(BaseModel):
    title: str
    link: str
    image: str
    price: str | None = None
    source: str


@app.get("/")
def root():
    return {"message": "InstaLens API is running"}


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.post("/api/analyze")
async def analyze_reel(request: AnalyzeRequest):
    try:
        print(f"Processing reel: {request.reel_url}")
        frames = await video_processor.extract_frames(request.reel_url)
        
        if not frames:
            raise HTTPException(status_code=400, detail="Could not extract frames from reel")
        
        vision_results = await vision_analyzer.identify_object(frames, request.query)
        
        if not vision_results.get("found"):
            return {
                "success": False,
                "message": f"Could not identify '{request.query}' in the reel",
                "products": []
            }
        
        search_query = vision_results.get("search_query", request.query)
        products = await product_searcher.find_products(search_query)
        
        return {
            "success": True,
            "message": f"Found {len(products)} similar products",
            "item_description": vision_results.get("description"),
            "products": products
        }
        
    except Exception as e:
        print(f"Error analyzing reel: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))
    finally:
        video_processor.cleanup()


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
