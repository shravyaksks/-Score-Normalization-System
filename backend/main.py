from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from schemas import ScoreRequest, ScoreResponse
from normalizer import ScoreNormalizer

app = FastAPI(title="Score Normalization System")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For testing, allow all. Change to ["http://localhost:5173"] later.
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Normalization API is active. Use /normalize for processing."}

@app.post("/api/normalize", response_model=ScoreResponse)
async def normalize_scores(request: ScoreRequest):
    try:
        # Call the logic layer
        results = ScoreNormalizer.calculate_z_scores(request.scores_data)
        return {"normalized_results": results}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))