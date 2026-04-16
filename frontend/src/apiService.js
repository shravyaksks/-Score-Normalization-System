const BASE_URL = 'http://127.0.0.1:8000/api';

export const normalizeScores = async (scoresData) => {
  try {
    const response = await fetch(`${BASE_URL}/normalize`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      // The body matches the Dict[str, List[float]] Pydantic schema
      body: JSON.stringify({ scores_data: scoresData }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.detail || 'Normalization failed');
    }

    const data = await response.json();
    return data.normalized_results;
  } catch (error) {
    console.error('Connection Error:', error);
    throw error;
  }
};