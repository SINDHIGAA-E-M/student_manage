import { GoogleGenAI } from "@google/genai";

let ai = null;

if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    });
} else {
    console.warn("GEMINI_API_KEY not found. AI features are disabled.");
}

export default ai;




