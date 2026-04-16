import numpy as np

class ScoreNormalizer:
    @staticmethod
    def calculate_z_scores(scores_dict: dict) -> dict:
        normalized_results = {}
        for level, scores in scores_dict.items():
            arr = np.array(scores)
            if len(arr) == 0:
                normalized_results[level] = []
                continue
            
            std_dev = np.std(arr)
            if std_dev == 0:
                # If no variance, everyone is "average" (0.0)
                normalized_results[level] = [0.0] * len(arr)
            else:
                z_scores = (arr - np.mean(arr)) / std_dev
                normalized_results[level] = np.round(z_scores, 3).tolist()
        return normalized_results