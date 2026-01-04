import React, { useState } from 'react';

const COMMON_PLANTS = [
    {
        id: "plant_monstera_deliciosa",
        common_name: "Monstera Deliciosa",
        scientific_name: "Monstera deliciosa"
    },
    {
        id: "plant_snake_plant",
        common_name: "Snake Plant",
        scientific_name: "Dracaena trifasciata"
    },
    {
        id: "plant_fiddle_leaf_fig",
        common_name: "Fiddle Leaf Fig",
        scientific_name: "Ficus lyrata"
    },
    {
        id: "plant_pothos",
        common_name: "Devil's Ivy (Pothos)",
        scientific_name: "Epipremnum aureum"
    },
    {
        id: "plant_peace_lily",
        common_name: "Peace Lily",
        scientific_name: "Spathiphyllum"
    },
    {
        id: "plant_spider_plant",
        common_name: "Spider Plant",
        scientific_name: "Chlorophytum comosum"
    },
    {
        id: "plant_rubber_plant",
        common_name: "Rubber Plant",
        scientific_name: "Ficus elastica"
    },
    {
        id: "plant_aloe_vera",
        common_name: "Aloe Vera",
        scientific_name: "Aloe vera"
    },
    {
        id: "plant_zz_plant",
        common_name: "ZZ Plant",
        scientific_name: "Zamioculcas zamiifolia"
    },
    {
        id: "plant_jade_plant",
        common_name: "Jade Plant",
        scientific_name: "Crassula ovata"
    }
];

const COMMON_SYMPTOMS = [
    'yellow_leaves', 'mushy_stems', 'foul_smell_soil', 'stunted_growth',
];

export interface DiagnosisInputData {
    plantId: string;
    plantName: string;
    confidence: number;
    symptoms: string[];
    image: File | null;
}

interface DiagnosisInputProps {
    onSubmit: (data: DiagnosisInputData) => void;
}

export const DiagnosisInput: React.FC<DiagnosisInputProps> = ({ onSubmit }) => {
    const [selectedPlantId, setSelectedPlantId] = useState<string>('');
    const [confidence, setConfidence] = useState<number>(0.9);
    const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
    const [image, setImage] = useState<File | null>(null);
    const [validationError, setValidationError] = useState<string | null>(null);

    const handleSymptomChange = (symptom: string) => {
        setSelectedSymptoms(prev =>
            prev.includes(symptom)
                ? prev.filter(s => s !== symptom)
                : [...prev, symptom]
        );
        if (validationError) setValidationError(null);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setImage(e.target.files[0]);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setValidationError(null);

        if (!selectedPlantId) {
            setValidationError('Please select a plant to proceed.');
            return;
        }

        const plant = COMMON_PLANTS.find(p => p.id === selectedPlantId);

        if (selectedSymptoms.length === 0) {
            setValidationError('Please select at least one symptom.');
            return;
        }

        onSubmit({
            plantId: selectedPlantId,
            plantName: plant?.common_name || selectedPlantId,
            confidence,
            symptoms: selectedSymptoms,
            image
        });
    };

    return (
        <div className="p-6 bg-white rounded-lg shadow-md max-w-lg mx-auto border border-gray-200">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Identify Plant Problem</h2>
            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Plant Selection */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Select Plant</label>
                    <select
                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500 focus:outline-none"
                        value={selectedPlantId}
                        onChange={(e) => setSelectedPlantId(e.target.value)}
                    >
                        <option value="">-- Select a Plant --</option>
                        {COMMON_PLANTS.map(plant => (
                            <option key={plant.id} value={plant.id}>
                                {plant.common_name} ({plant.scientific_name})
                            </option>
                        ))}
                    </select>
                </div>

                {/* Confidence Level */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Plant Confidence (0-1)</label>
                    <input
                        type="number"
                        step="0.05"
                        min="0"
                        max="1"
                        className="w-full p-2 border border-gray-300 rounded focus:ring-2 focus:ring-green-500"
                        value={confidence}
                        onChange={(e) => setConfidence(parseFloat(e.target.value))}
                    />
                </div>

                {/* Symptoms */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Observed Symptoms</label>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                        {COMMON_SYMPTOMS.map(symptom => (
                            <label key={symptom} className="flex items-center space-x-2 p-1 hover:bg-gray-50 rounded cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={selectedSymptoms.includes(symptom)}
                                    onChange={() => handleSymptomChange(symptom)}
                                    className="rounded text-green-600 focus:ring-green-500"
                                />
                                <span className="text-gray-700">{symptom.replace(/_/g, ' ')}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Image Upload */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Upload Image (Optional)</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                    />
                    {image && <p className="text-xs text-gray-500 mt-1">Selected: {image.name}</p>}
                </div>

                {/* Submit */}
                {validationError && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-sm rounded">
                        {validationError}
                    </div>
                )}
                <button
                    type="submit"
                    className="w-full py-2 px-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg shadow transition-colors"
                >
                    Diagnose Problem
                </button>
            </form>
        </div>
    );
};
