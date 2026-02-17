
import { GoogleGenAI, Type } from "@google/genai";
import { MachinePart } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const extractPartFromImage = async (base64Image: string): Promise<Partial<MachinePart>> => {
  const model = 'gemini-3-flash-preview';
  
  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image,
          },
        },
        {
          text: `Extract technical details from this machine part tag. 
          Return the data in the following JSON format:
          {
            "name": "Machine Part Name",
            "type": "Part Category",
            "material": "Main Material",
            "rawMaterials": "Raw material components",
            "units": "Measurement Units",
            "description": "Short technical description of the part",
            "machineContext": "Detailed explanation of where this part fits in a larger machine and its primary function."
          }
          If any value is missing, use "N/A".`,
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          type: { type: Type.STRING },
          material: { type: Type.STRING },
          rawMaterials: { type: Type.STRING },
          units: { type: Type.STRING },
          description: { type: Type.STRING },
          machineContext: { type: Type.STRING },
        },
        required: ["name", "type", "material", "rawMaterials", "units", "description", "machineContext"]
      }
    },
  });

  try {
    const data = JSON.parse(response.text || "{}");
    return {
      ...data,
      id: data.name.toLowerCase().replace(/\s+/g, '-'),
      lastUpdated: new Date().toLocaleString(),
      status: 'In Stock',
    };
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Could not extract data from the image.");
  }
};
