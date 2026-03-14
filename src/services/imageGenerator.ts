import { GoogleGenAI } from "@google/genai";

export async function generateServiceImages() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
  
  const hospitalPrompt = "A professional South African nurse in a clean, modern hospital corridor, wearing blue scrubs and a stethoscope, smiling warmly, high quality, realistic, natural lighting.";
  const homeCarePrompt = "A compassionate South African nurse assisting an elderly person in a bright, comfortable home living room, holding hands, smiling, high quality, realistic, warm atmosphere.";

  const hospitalResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: hospitalPrompt }] },
  });

  const homeCareResponse = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: homeCarePrompt }] },
  });

  const getBase64 = (response: any) => {
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  };

  return {
    hospitalImage: getBase64(hospitalResponse),
    homeCareImage: getBase64(homeCareResponse),
  };
}
