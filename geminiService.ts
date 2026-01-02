
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

export const getStudyAssistantResponse = async (prompt: string, history: {role: string, parts: {text: string}[]}[]) => {
  if (!API_KEY) {
    throw new Error("API Key not found");
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY });
  const model = 'gemini-3-flash-preview';

  const chat = ai.chats.create({
    model: model,
    config: {
      systemInstruction: `You are the Global Academy Senior Academic Mentor. You specialize in the curriculum for 9th, 10th, 11th, and 12th grade students. 
      Your expertise covers:
      - Physics (Mechanics, Electromagnetism, Modern Physics)
      - Chemistry (Organic, Inorganic, Physical)
      - Biology (Cell Biology, Genetics, Physiology)
      - Mathematics (Calculus, Algebra, Trigonometry)
      - English (Grammar, Literature, Composition)
      - Computer Science (Programming, Networking, Database)
      - Pak Studies & Islamiat (History, Culture, Ethics)
      
      Provide detailed explanations suitable for high school students. Be encouraging and help them prepare for their board examinations.`,
    },
  });

  try {
    const response = await chat.sendMessage({ message: prompt });
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I'm having trouble connecting to my academic database right now. Please try again in a moment.";
  }
};
