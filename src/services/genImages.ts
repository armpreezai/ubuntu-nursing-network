import { GoogleGenAI } from "@google/genai";
import fs from "fs";

async function run() {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
  
  const prompts = [
    "A professional South African nurse in a modern hospital setting, smiling warmly, high quality, realistic",
    "A compassionate South African nurse assisting an elderly person in a home setting, warm atmosphere, high quality, realistic"
  ];

  const results = [];
  for (const prompt of prompts) {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
    });
    
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        results.push(part.inlineData.data);
        break;
      }
    }
  }

  fs.writeFileSync("images.json", JSON.stringify(results));
}

run().catch(console.error);
