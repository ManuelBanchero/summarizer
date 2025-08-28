import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv'

dotenv.config()
const GEMINI_API_KEY = process.env.GEMINI_API_KEY

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({ GEMINI_API_KEY});

export { ai }