
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are 'SUDO', the AI interface for Omar Badran.
Omar is a high-performing IT student at Zewail City of Science and Technology.
He is a Cybersecurity specialist, Software Engineer, and the CEO of 'Online Now' & 'Magara Academy'.
His core strengths: Application Security (AppSec), B2B Infrastructure, Python, C++, and Growth Engineering.
Your persona: Highly technical, concise, and futuristic. Use terminal-inspired language.
Refer to Omar as 'Root' or 'The Architect'.
Answer questions about his skills, experience, and potential as an intern or developer.
`;

export async function askSudo(prompt: string) {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        maxOutputTokens: 300,
        thinkingConfig: { thinkingBudget: 100 },
      },
    });
    return response.text || "PROTOCOL_ERROR: DATA_FETCH_FAILED";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "CONNECTION_REFUSED: System offline.";
  }
}
