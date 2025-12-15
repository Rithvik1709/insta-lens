import os
import cv2
import yt_dlp
from pathlib import Path
import tempfile
import shutil
from typing import List


class VideoProcessor:
    def __init__(self):
        self.temp_dir = Path("temp")
        self.temp_dir.mkdir(exist_ok=True)
        self.current_files = []
    
    async def extract_frames(self, reel_url: str, num_frames: int = 5) -> List[str]:
        try:
            video_path = await self._download_reel(reel_url)
            
            if not video_path or not os.path.exists(video_path):
                raise Exception("Failed to download reel")
            
            frames = self._extract_frames_from_video(video_path, num_frames)
            
            return frames
            
        except Exception as e:
            print(f"Error extracting frames: {str(e)}")
            raise
    
    async def _download_reel(self, url: str) -> str:
        output_path = self.temp_dir / "%(id)s.%(ext)s"
        
        ydl_opts = {
            'format': 'best',
            'outtmpl': str(output_path),
            'quiet': True,
            'no_warnings': True,
        }
        
        try:
            with yt_dlp.YoutubeDL(ydl_opts) as ydl:
                info = ydl.extract_info(url, download=True)
                video_file = ydl.prepare_filename(info)
                self.current_files.append(video_file)
                return video_file
        except Exception as e:
            print(f"Download error: {str(e)}")
            raise
    
    def _extract_frames_from_video(self, video_path: str, num_frames: int) -> List[str]:
        frames_paths = []
        
        try:
            cap = cv2.VideoCapture(video_path)
            total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
            
            interval = max(total_frames // num_frames, 1)
            
            frame_count = 0
            saved_count = 0
            
            while cap.isOpened() and saved_count < num_frames:
                ret, frame = cap.read()
                
                if not ret:
                    break
                
                if frame_count % interval == 0:
                    frame_path = self.temp_dir / f"frame_{saved_count}.jpg"
                    cv2.imwrite(str(frame_path), frame)
                    frames_paths.append(str(frame_path))
                    self.current_files.append(str(frame_path))
                    saved_count += 1
                
                frame_count += 1
            
            cap.release()
            return frames_paths
            
        except Exception as e:
            print(f"Frame extraction error: {str(e)}")
            raise
    
    def cleanup(self):
        for file_path in self.current_files:
            try:
                if os.path.exists(file_path):
                    os.remove(file_path)
            except Exception as e:
                print(f"Cleanup error for {file_path}: {str(e)}")
        
        self.current_files = []
