import React from 'react';
import type { DiagnosisResult } from '../types';

interface DiagnosisResultProps {
    results: DiagnosisResult[];
}

export const DiagnosisResultDisplay: React.FC<DiagnosisResultProps> = ({ results }) => {
    if (!results || results.length === 0) {
        return null;
    }

    const primaryDiagnosis = results[0];
    const otherDiagnoses = results.slice(1);

    return (
        <div className="space-y-6 max-w-lg mx-auto mt-8">
            {/* Primary Diagnosis */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 shadow-sm">
                <div className="flex justify-between items-start mb-4">
                    <h2 className="text-2xl font-bold text-green-800">{primaryDiagnosis.problem.name}</h2>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-sm font-medium bg-green-100 text-green-800">
                        {Math.round(primaryDiagnosis.confidence * 100)}% Confidence
                    </span>
                </div>

                <p className="text-gray-700 mb-4">{primaryDiagnosis.problem.description}</p>

                <div>
                    <h3 className="font-semibold text-green-700 mb-2">Common Symptoms:</h3>
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                        {primaryDiagnosis.problem.common_symptoms.map((symptom, index) => (
                            <li key={index}>{symptom}</li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Secondary Diagnoses */}
            {otherDiagnoses.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Other Possibilities</h3>
                    <div className="space-y-4">
                        {otherDiagnoses.map((result) => (
                            <div key={result.problem.id} className="border-t border-gray-100 pt-3 first:border-0 first:pt-0">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h4 className="font-medium text-gray-800">{result.problem.name}</h4>
                                    <span className="text-sm text-gray-500">
                                        {Math.round(result.confidence * 100)}%
                                    </span>
                                </div>
                                <p className="text-sm text-gray-600 mb-2">{result.problem.description}</p>
                                <div>
                                    <h3 className="font-semibold text-green-700 mb-2">Common Symptoms:</h3>
                                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                                        {result.problem.common_symptoms.map((symptom, index) => (
                                            <li key={index}>{symptom}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
