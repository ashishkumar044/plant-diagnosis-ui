export interface DiagnosisRequest {
    plantId: string;
    plantConfidence: number;
    imageUrl?: string;
    symptoms: Array<{ name: string; source: 'user' }>;
}

export interface DiagnosisResult {
    problem: {
        id: string;
        name: string;
        type: string;
        description: string;
        common_symptoms: string[];
    };
    confidence: number;
    reasons: string[];
    explanation: string;
}

export interface DiagnosisResponse {
    sessionId: string;
    diagnosis: DiagnosisResult[];
}
