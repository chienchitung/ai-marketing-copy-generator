import { GoogleGenAI, Type } from "@google/genai";
import { CopyRequest, GeneratedCopy } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const languageMap: { [key: string]: string } = {
  'en': 'English',
  'zh-tw': 'Traditional Chinese (繁體中文)'
};

export async function generateMarketingCopy(request: CopyRequest): Promise<GeneratedCopy[]> {
  try {
    const targetLanguage = languageMap[request.language] || 'English';
    const prompt = `
      You are an expert marketing copywriter. Your task is to generate 3 compelling and effective marketing copy versions based on the user-provided information.
      **IMPORTANT: The entire output, including copy, hashtags, and CTA, must be in ${targetLanguage}.**

      **Product/Service Information:**
      - **Name:** ${request.productName}
      - **Description:** ${request.productDescription}
      - **Target Audience:** ${request.targetAudience}
      - **Desired Style:** ${request.style}
      - **Intended Purpose/Platform:** ${request.purpose}
      - **Keywords to include:** ${request.keywords || 'None specified'}

      For each version, you must provide:
      1.  The main copy text.
      2.  A single string of relevant hashtags, each starting with # and separated by spaces.
      3.  A strong, clear call-to-action (CTA).

      Follow the requested style and tailor the content for the specified purpose and audience. Ensure the output is in the required JSON format.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              copy: {
                type: Type.STRING,
                description: 'The main marketing copy text.',
              },
              hashtags: {
                type: Type.STRING,
                description: 'A single string of relevant hashtags, each starting with #.',
              },
              cta: {
                type: Type.STRING,
                description: 'A compelling call-to-action.',
              },
            },
            required: ['copy', 'hashtags', 'cta'],
          },
        },
      },
    });

    const jsonText = response.text.trim();
    const parsedResponse = JSON.parse(jsonText);

    // Add a unique ID to each generated copy
    return parsedResponse.map((item: Omit<GeneratedCopy, 'id'>) => ({
        ...item,
        id: crypto.randomUUID(),
    }));

  } catch (error) {
    console.error("Error generating marketing copy:", error);
    throw new Error("Failed to generate copy. Please check the console for more details.");
  }
}
