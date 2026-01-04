import axios from 'axios';
import type { DiagnosisRequest, DiagnosisResponse } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

export const diagnosePlant = async (request: DiagnosisRequest): Promise<DiagnosisResponse> => {
    try {
        const response = await apiClient.post<DiagnosisResponse>('/diagnose', request);
        return response.data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            throw new Error(error.response?.data?.message || error.message || 'Failed to diagnose plant');
        }
        throw new Error('An unexpected error occurred during diagnosis');
    }
};
