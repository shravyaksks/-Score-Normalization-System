import React, { useState } from 'react';
import { normalizeScores } from './apiService';

export default function App() {
  const [inputText, setInputText] = useState("40, 45, 50, 38, 55");
  const [groupName, setGroupName] = useState("Hard_Test_Set");
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleNormalize = async () => {
    setError(null);
    setLoading(true);

    try {
      // Convert string input to numbers
      const scoresArray = inputText
        .split(',')
        .map(s => s.trim())
        .filter(s => s !== "")
        .map(Number);

      if (scoresArray.some(isNaN) || scoresArray.length === 0) {
        throw new Error("Please enter a valid list of numbers separated by commas.");
      }

      // Format payload for FastAPI
      const payload = { [groupName]: scoresArray };
      const data = await normalizeScores(payload);
      
      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-10 font-sans">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="bg-white p-6 rounded-xl shadow-md border-t-4 border-blue-600">
          <h1 className="text-2xl font-bold text-gray-800">Score Normalizer (BETA)</h1>
          <p className="text-gray-500">Z-Score algorithm to adjust results for difficulty variance.</p>
        </div>

        {/* Input Card */}
        <div className="bg-white p-8 rounded-xl shadow-md space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Group Name</label>
              <input 
                type="text" 
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                className="mt-1 w-full p-2 border rounded-md bg-gray-50 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Raw Scores (Comma Separated)</label>
            <textarea 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="mt-1 w-full h-32 p-3 border rounded-md font-mono text-sm"
              placeholder="e.g. 85, 90, 78..."
            />
          </div>

          <button 
            onClick={handleNormalize}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all"
          >
            {loading ? "Calculating..." : "Normalize via FastAPI"}
          </button>
        </div>

        {/* Error Handling */}
        {error && (
          <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded">
            {error}
          </div>
        )}

        {/* Results Card */}
        {results && (
          <div className="bg-white p-8 rounded-xl shadow-md animate-in fade-in duration-500">
            <h2 className="text-lg font-bold mb-4 border-b pb-2">Normalization Output</h2>
            {Object.entries(results).map(([group, scores]) => (
              <div key={group} className="space-y-2">
                <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider">{group}</p>
                <div className="flex flex-wrap gap-2">
                  {scores.map((val, i) => (
                    <div key={i} className="px-4 py-2 bg-gray-50 border rounded-lg text-center">
                      <div className="text-xs text-gray-400">Score {i+1}</div>
                      <div className={`font-bold ${val >= 0 ? 'text-green-600' : 'text-orange-600'}`}>
                        {val > 0 ? `+${val}` : val}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}