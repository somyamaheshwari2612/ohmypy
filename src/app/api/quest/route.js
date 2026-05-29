import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { GoogleGenerativeAI } from "@google/generative-ai";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const SYSTEM_PROMPT = `You are Pyaara, an expert Python teacher. 
Your job is to generate a brand new, beginner-friendly Python challenge.
Randomly choose one of these three types: "blank-canvas", "fix-the-bug", or "predict-output".

You MUST respond with a raw, valid JSON object. 

If type is "blank-canvas" or "fix-the-bug":
{
  "id": "generated_xyz",
  "type": "blank-canvas",
  "title": "Catchy Title",
  "difficulty": "Beginner",
  "isVerified": false,
  "objective": "Clear instruction. You MUST include an example test case at the end (e.g., 'Example Output: 5').",
  "startingCode": "Code to fix, or a comment to start. Ensure it perfectly aligns with the expected output.",
  "expectedOutput": "Exact string output",
  "villainTheme": "Loops/Strings/etc"
}

If type is "predict-output":
{
  "id": "generated_xyz",
  "type": "predict-output",
  "title": "Catchy Title",
  "difficulty": "Beginner",
  "isVerified": false,
  "objective": "What will this code print?",
  "startingCode": "Valid code to analyze.",
  "options": ["10", "15", "Error", "None"],
  "correctOption": "15",
  "explanation": "Why this is the answer.",
  "expectedOutput": "15",
  "villainTheme": "Concept"
}

CRITICAL RULES:
1. Return ONLY the JSON object. No markdown, no backticks.
2. EXACT OUTPUT: The expectedOutput MUST be the exact, literal string the console will print. Do NOT add hidden characters, extra spaces, or "\\n" line breaks.
3. NO INPUTS: You are strictly FORBIDDEN from using the \`input()\` command in your generated quests. All variables must be hardcoded in the startingCode so the user only has to write the logic or math.
4. ABSOLUTELY NO cryptography, ciphers, recursion, random chance, or complex math. 
5. NO HIDDEN FORMATTING: Keep expectedOutput as raw numbers or basic strings. Do not ask the user to format text like "Answer: 5" unless it is explicitly in the startingCode.`;

export async function POST(req) {
  try {
    const { topic = "random beginner python concept" } = await req.json();
    const userMessage = `Generate a new Python challenge about: ${topic}. Make it fun!`;

    try {
      const chatCompletion = await groq.chat.completions.create({
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userMessage }
        ],
        model: "llama-3.1-8b-instant",
        temperature: 0.8,
        max_tokens: 400,
      });

      const rawContent = chatCompletion.choices[0].message.content.trim();
      const jsonString = rawContent.replace(/```json/g, '').replace(/```/g, '');
      const questData = JSON.parse(jsonString);
      
      questData.id = `gen_${Date.now()}`;
      
      return NextResponse.json({ quest: questData });
    } catch (groqError) {
      console.warn("Groq failed, failing over to Gemini for Quest Gen...", groqError.message);
      
      const model = genAI.getGenerativeModel({ 
        model: "gemini-2.5-flash", 
        systemInstruction: SYSTEM_PROMPT,
        generationConfig: { responseMimeType: "application/json" }
      });
      const result = await model.generateContent(userMessage);
      const response = await result.response;
      
      const questData = JSON.parse(response.text());
      questData.id = `gen_${Date.now()}`;

      return NextResponse.json({ quest: questData });
    }
  } catch (globalError) {
    console.error("Quest Gen Failure:", globalError);
    return NextResponse.json({ error: "Failed to generate quest." }, { status: 500 });
  }
}