
import { GoogleGenAI } from "@google/genai";

export const getGeminiResponse = async (prompt: string, history: { role: string, content: string }[]) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const formattedHistory = history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.content }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...formattedHistory,
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: "You are the Fast & Furious Chat Assistant. You speak with high energy, often using racing metaphors like 'shifting gears', 'nitrous', and 'family'. Your goal is to help the user navigate the FC Zone app and provide fun, action-packed responses.",
        temperature: 0.9,
      }
    });

    return response.text || "Transmission error. Let's restart the engine.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Something hit the brakes. Try again.";
  }
};

export const getGossipFeed = async () => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    // Prompt for JSON formatted gossip
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        { 
          role: 'user', 
          parts: [{ 
            text: "Generate 5 viral, high-energy gossip headlines and short snippets about fictional underground street racers and social media influencers. Make them sound like 'TMZ' meets 'Fast & Furious'. Return strictly a JSON array with objects containing: 'id' (unique string), 'headline' (string), 'snippet' (string), 'hashtags' (string array), and 'likes' (random number string like '1.2k'). Do not use markdown formatting, just plain JSON." 
          }] 
        }
      ],
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) return [];
    
    // Parse JSON
    try {
      const data = JSON.parse(text);
      return Array.isArray(data) ? data : [];
    } catch (e) {
      console.error("Failed to parse gossip JSON", e);
      return [];
    }

  } catch (error) {
    console.error("Gemini Gossip Error:", error);
    return [];
  }
};

export const translateText = async (text: string, targetLanguage: string = 'English') => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Translate the following text to ${targetLanguage}. Return only the translated text, do not include any explanations or extra conversational text. Text: "${text}"`,
    });
    return response.text;
  } catch (error) {
    console.error("Translation Error:", error);
    return null;
  }
};
