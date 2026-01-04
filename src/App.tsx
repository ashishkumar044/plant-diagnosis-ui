import { useState } from 'react';
import { DiagnosisInput, type DiagnosisInputData } from './components/DiagnosisInput';
import { DiagnosisResultDisplay } from './components/DiagnosisResultDisplay';
import { diagnosePlant } from './services';
import type { DiagnosisResponse } from './types';

function App() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResponse | null>(null);

  const handleDiagnosisSubmit = async (data: DiagnosisInputData) => {
    setLoading(true);
    setError(null);
    setDiagnosis(null);

    try {
      const result = await diagnosePlant({
        plantId: data.plantId,
        plantConfidence: data.confidence,
        symptoms: data.symptoms.map(s => ({ name: s, source: 'user' as const })),
        // imageUrl: data.image ? URL.createObjectURL(data.image) : undefined 
        // Note: For MVP we are not actually uploading the file to backend yet.
      });
      setDiagnosis(result);

      if (!result.diagnosis || result.diagnosis.length === 0) {
        setError('No diagnosis could be determined. Please try different symptoms or check your input.');
        setDiagnosis(null); // Clear diagnosis if empty
      }
    } catch (err: any) {
      let message = 'An unknown error occurred.';
      if (err instanceof Error) {
        message = err.message;
      }

      // Basic check for common connectivity issues if message is generic
      if (message.includes('Network Error') || message.includes('Failed to fetch')) {
        message = 'Unable to connect to the diagnosis server. Please ensure the backend is running.';
      }

      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-extrabold text-green-700 tracking-tight">
            Plant Diagnosis MVP
          </h1>
          <p className="mt-2 text-lg text-gray-600">
            Identify plant problems based on symptoms.
          </p>
        </header>

        <main className="space-y-8">
          <DiagnosisInput onSubmit={handleDiagnosisSubmit} />

          {loading && (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-700"></div>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-500" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          )}

          {diagnosis && (
            <div className="animate-fade-in">
              <DiagnosisResultDisplay results={diagnosis.diagnosis} />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
