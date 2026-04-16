from pydantic import BaseModel
from typing import List, Dict

class ScoreRequest(BaseModel):
    # Expects a dictionary like {"Hard": [40, 50], "Easy": [80, 90]}
    scores_data: Dict[str, List[float]]

class ScoreResponse(BaseModel):
    normalized_results: Dict[str, List[float]]