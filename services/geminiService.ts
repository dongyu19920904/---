import { GoogleGenAI } from "@google/genai";
import { StyleCategory } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const MODEL_NAME = 'gemini-2.5-flash-image';

/**
 * Generates an outfit flat-lay based on an input item and a target style.
 */
export const generateOutfit = async (
  base64Item: string,
  style: StyleCategory
): Promise<string> => {
  try {
    // English prompt structure works best for layout control, but we inject the Chinese style term
    // which Gemini understands perfectly for cultural nuance (e.g., "松弛感" implies a specific relaxed chic).
    const prompt = `
      Create a high-quality fashion flat-lay photograph (OOTD style).
      Central focus: The clothing item provided in the input image.
      Goal: Create a complete outfit styling matching the theme: "${style}".
      Context: Add matching shoes, accessories (bags, jewelry), and complementary clothing pieces suitable for a "${style}" occasion.
      Background: Clean, neutral, high-end studio lighting (Xiaohongshu/Pinterest aesthetic).
      Perspective: Top-down flat lay.
      Style: Trendy, aesthetic, and color-coordinated.
    `;

    const cleanBase64 = base64Item.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/png',
              data: cleanBase64,
            },
          },
          { text: prompt },
        ],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No image generated.");
  } catch (error) {
    console.error(`Error generating ${style} outfit:`, error);
    throw error;
  }
};

/**
 * Edits an existing image based on a user text prompt.
 */
export const editImageWithPrompt = async (
  base64Image: string,
  userPrompt: string
): Promise<string> => {
  try {
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, '');
    
    // Wrap the user prompt to ensure it's treated as an image editing instruction
    const fullPrompt = `Edit this fashion flat-lay image: ${userPrompt}. Maintain the high-quality aesthetic.`;

    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/png',
              data: cleanBase64,
            },
          },
          { text: fullPrompt },
        ],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }

    throw new Error("No edited image returned.");
  } catch (error) {
    console.error("Error editing image:", error);
    throw error;
  }
};