import base64
from openai import OpenAI
from typing import List, Dict
import os


class VisionAnalyzer:
    def __init__(self, api_key: str):
        self.client = OpenAI(api_key=api_key)
    
    async def identify_object(self, frame_paths: List[str], query: str) -> Dict:
        try:
            selected_frames = frame_paths[:3]
            
            encoded_images = []
            encoded_images = []
            for frame_path in selected_frames:
                with open(frame_path, "rb") as img_file:
                    encoded = base64.b64encode(img_file.read()).decode('utf-8')
                    encoded_images.append(encoded)
            
            messages_content = [
                {
                    "type": "text",
                    "text": f"""Analyze these frames from an Instagram reel. The user is looking for: "{query}"

Your task:
1. Identify if the {query} is visible in any of these frames
2. Provide a detailed description of the {query} including:
   - Color(s)
   - Style/design
   - Material (if visible)
   - Any distinctive features
3. Create a search query that would help find similar products online

Respond in JSON format:
{{
    "found": true/false,
    "description": "detailed description of the item",
    "search_query": "optimized search query for product search"
}}"""
                }
            ]
            

            for encoded_img in encoded_images:
                messages_content.append({
                    "type": "image_url",
                    "image_url": {
                        "url": f"data:image/jpeg;base64,{encoded_img}"
                    }
                })
            
            response = self.client.chat.completions.create(
                model="gpt-4o",
                messages=[
                    {
                        "role": "user",
                        "content": messages_content
                    }
                ],
                max_tokens=500,
                response_format={"type": "json_object"}
            )
            
            import json
            result = json.loads(response.choices[0].message.content)
            
            return result
            
        except Exception as e:
            print(f"Vision analysis error: {str(e)}")
            return {
                "found": False,
                "description": "",
                "search_query": query
            }
