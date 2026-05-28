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
  "type": "blank-canvas" OR "fix-the-bug",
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
  "expectedOutput": "15\\n",
  "villainTheme": "Concept"
}

CRITICAL RULES:
1. Return ONLY the JSON object. No markdown, no backticks.
2. The expectedOutput MUST be exact.
3. ABSOLUTELY NO cryptography, ciphers, recursion, random chance, or complex math. 
4. DO NOT use words like "sometimes", "randomly", or "malfunction". Keep scenarios strictly linear and 100% predictable.
5. The objective MUST clearly state the exact goal and provide an explicit example of the final output.
6. NO HIDDEN FORMATTING: If the expectedOutput requires a specific string format (like adding a "$" or "kg"), you MUST explicitly state that in the objective. Otherwise, keep expectedOutput as raw numbers or basic strings.`;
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
        max_tokens: 300,
      });

      const rawContent = chatCompletion.choices[0].message.content.trim();
      // Clean potential markdown blocks just in case
      const jsonString = rawContent.replace(/```json/g, '').replace(/```/g, '');
      const questData = JSON.parse(jsonString);
      
      // Ensure the ID is unique
      questData.id = `gen_${Date.now()}`;
      
      return NextResponse.json({ quest: questData });
    } catch (groqError) {
      console.warn("Groq failed, failing over to Gemini for Quest Gen...", groqError.message);
      
      const model = genAI.getGenerativeModel({ 
        model: "gemini-2.5-flash", 
        systemInstruction: SYSTEM_PROMPT,
        generationConfig: { responseMimeType: "application/json" } // Gemini JSON mode!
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