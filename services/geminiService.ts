
import { GoogleGenAI, Type } from "@google/genai";
import { ComplaintType, Priority } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    priority: {
      type: Type.STRING,
      description: 'The priority of the complaint. Must be one of: Low, Medium, High.',
      enum: [Priority.LOW, Priority.MEDIUM, Priority.HIGH],
    },
    suggestedAction: {
      type: Type.STRING,
      description: 'A brief, actionable next step for the municipal team. E.g., "Dispatch a repair crew within 24 hours."',
    },
  },
  required: ['priority', 'suggestedAction'],
};

export const analyzeComplaint = async (
  type: ComplaintType,
  description: string
): Promise<{ priority: Priority; suggestedAction: string }> => {
  try {
    const prompt = `You are a municipal operations dispatcher. A citizen has submitted a complaint. Analyze the type and description to determine its urgency. Complaint Type: ${type}. Description: "${description}". Based on this, determine a priority level and a suggested action. Respond only with the JSON object matching the provided schema.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonText = response.text.trim();
    const parsed = JSON.parse(jsonText);
    
    // Validate priority enum
    if (!Object.values(Priority).includes(parsed.priority)) {
        console.warn(`Invalid priority from AI: ${parsed.priority}. Defaulting to Medium.`);
        parsed.priority = Priority.MEDIUM;
    }
    
    return parsed;

  } catch (error) {
    console.error("Error analyzing complaint with Gemini API:", error);
    // Return a default response on error
    return {
      priority: Priority.MEDIUM,
      suggestedAction: "Manual review required due to AI analysis error.",
    };
  }
};
