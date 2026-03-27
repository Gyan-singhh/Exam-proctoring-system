from fastapi import FastAPI
from pydantic import BaseModel
import base64
import numpy as np
import cv2
from app.vision_engine import analyze_frame
from app.violation_rules import apply_rules
import app.object_detection as detect_objects

app = FastAPI()

class FrameRequest(BaseModel):
    image: str

@app.get("/")
def read_root():
    return {"message": "AI Proctoring System Running"}

@app.post("/proctoring")
def proctoring(data: FrameRequest):
    image_data = data.image.split(",")[1]
    image_bytes = base64.b64decode(image_data)
    np_arr = np.frombuffer(image_bytes, np.uint8)
    frame = cv2.imdecode(np_arr, cv2.IMREAD_COLOR)

    vision_result = analyze_frame(frame)

    object_violation, objects_detected = detect_objects.detect_objects(frame)

    combined_data = {
        **vision_result,
        "object_violation": object_violation,
        "objects_detected": objects_detected
    }

    decision = apply_rules(combined_data)

    return {**combined_data, **decision}
