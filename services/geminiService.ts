
import { GoogleGenAI } from "@google/genai";
import type { DreamHomeResult } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export async function visualizeDreamHome(prompt: string): Promise<DreamHomeResult> {
  if (!prompt.trim()) {
    throw new Error("Prompt cannot be empty.");
  }

  const descriptionPrompt = `Write a captivating, high-end real estate listing description for the following property concept: "${prompt}". Focus on evoking a sense of luxury, comfort, and unique lifestyle opportunities. Keep it to one paragraph.`;

  try {
    const [imageResponse, descriptionResponse] = await Promise.all([
      ai.models.generateImages({
        model: 'imagen-4.0-generate-001',
        prompt: `A stunning, high-resolution, photorealistic image of a beautiful home: ${prompt}. Cinematic lighting, architectural photography style.`,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '16:9',
        },
      }),
      ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: descriptionPrompt,
      }),
    ]);

    const base64ImageBytes = imageResponse.generatedImages[0]?.image.imageBytes;
    if (!base64ImageBytes) {
      throw new Error("Image generation failed or returned no data.");
    }
    const imageUrl = `data:image/jpeg;base64,${base64ImageBytes}`;
    
    const description = descriptionResponse.text;

    // Generate random but plausible stats
    const beds = Math.floor(Math.random() * 4) + 2; // 2-5 beds
    const baths = Math.floor(Math.random() * (beds - 1)) + 2; // 2 to (beds) baths
    const sqft = 1200 + Math.floor(Math.random() * 3800); // 1200 - 5000 sqft
    const price = sqft * (300 + Math.floor(Math.random() * 450)); // Price based on sqft

    return {
      imageUrl,
      description,
      price: formatPrice(price),
      beds,
      baths,
      sqft,
    };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the Gemini API.");
  }
}
