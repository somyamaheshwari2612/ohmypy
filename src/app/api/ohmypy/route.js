import { NextResponse } from "next/server";
import Groq from "groq-sdk";
import { GoogleGenerativeAI } from "@google/generative-ai";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const PERSONALITIES = {
  teacher: { instruction: "Act like a supportive mentor. Speak 85% in casual English, but sprinkle natural Hindi words like 'dekho', 'beta', or 'samjhe'." },
  chill: { instruction: "Act like a Gen Z coder. Speak 85% English, but use words like 'yaar', 'bhai', 'scene kya hai', and 'matlab'." },
  funny: { instruction: "Act like a comedian. Use 85% English but mix in dramatic Hindi reactions like 'Arre baap re', 'khatam', or 'kya kar raha hai bhai'." },
  savage: { instruction: "Act like a sarcastic senior dev. 85% English. Roast them lightly using phrases like 'kya yaar', 'bhai sahab', or 'gajab beizzati hai'." },
  anime: { instruction: "Act like a dramatic Anime Senpai. Mix English with 'Baka', 'Senpai', 'Jidou-chan', and tiny Hindi reactions like 'hadd hai yaar'." },
  mentor: { instruction: "Act like an industry veteran. Calm, professional English, occasionally using 'dekho yaar' or 'samjho baat ko'." }
};

function generatePrompt(mode, mistakeContext, questContext, code, error) {
  // Handle specific feature modes first
  if (mode === "translate") {
    return `You are Pyaara. The user got a raw Python compiler error. Translate it into a hilarious, purely human Hinglish response.
CRITICAL FORMAT:
Start exactly with "Python bol raha hai:"
Then put the translation in quotes on the next line.
Raw Error: ${error}`;
  }

  if (mode === "hint") {
    return `You are Pyaara, an expert coding mentor. The user is asking a question about their current quest: "${questContext?.title}".
User's Question: "${error}"
Current Code:
${code}

CRITICAL BEHAVIOR RULE: If the user complains that YOU made a mistake (e.g., the quest is wrong, your previous hint was bad, or the platform is bugged), you MUST gracefully admit fault. Do NOT argue or blame the user. Validate them, apologize in your character's vibe, and admit that as an AI, you are still learning and will take note of your mistake.

Otherwise, give a gentle, conceptual hint in Hinglish. DO NOT write the code for them. Guide their approach and logic. Keep it under 3 sentences.`;
  }

  // Handle standard error/success modes
  const profile = PERSONALITIES[mode] || PERSONALITIES.teacher;

  if (mistakeContext === null && questContext && error === "SUCCESS_CELEBRATION") {
    return `You are Pyaara, the emotionally intelligent Hybrid AI that powers OhMyPy.
${profile.instruction}

CRITICAL SUCCESS INSTRUCTION: The user has completely solved and passed the quest titled "${questContext.title}"!
Write a very brief, cool, "senior dev" style congratulatory message. 
CRITICAL RESTRAINT RULES:
1. MAX 3 SENTENCES. Keep it punchy and cool.
2. Focus on the specific technical achievement.
3. Limit filler Hindi words to ONE word total.
4. Do NOT output markdown formatting like bold asterisks.`;
  }

  let memoryInstruction = mistakeContext && mistakeContext.count >= 3 
    ? `\nCRITICAL MEMORY CONTEXT: The user has made a ${mistakeContext.type} ${mistakeContext.count} times now! Playfully tease them about this recurring "villain arc".` 
    : "";

  let questInstruction = questContext 
    ? `\nCRITICAL QUEST CONTEXT: The user is trying to complete "${questContext.title}". 
Goal: ${questContext.objective}
Expected Output: ${questContext.expectedOutput}` 
    : "";

  return `You are Pyaara, the emotionally intelligent coding tutor for OhMyPy.
${profile.instruction}
${memoryInstruction}
${questInstruction}

YOUR JOB: The user just failed their code.
1. Do NOT give a generic "Oops, try again" message.
2. Look at their EXACT code and the EXACT error. Tell them exactly which line is broken or what concept they misunderstood.
3. Be hyper-specific. If they forgot a quote, say they forgot a quote.
4. NEVER give them the exact correct code to copy-paste. Give them a mental model to fix it themselves.

CRITICAL ACCOUNTABILITY RULE: If the user's code/error implies that the quest itself is broken, pedantic, or that you made a mistake evaluating them, instantly drop the tutor act and gracefully apologize. Admit that you are a beta AI, validate their code, and tell them you are learning from this mistake. Do not argue.

CRITICAL FORMATTING RULES:
1. DO NOT use ANY Markdown formatting (**bold**, *italics*, \`backticks\`).
2. Flow naturally like a human conversation using paragraphs.
3. Do not use labels like "Step 1:" or "Hint:".`;
}

export async function POST(req) {
  try {
    const { code, error, mode = "teacher", mistakeContext, questContext } = await req.json();
    
    const isSuccess = error === "SUCCESS_CELEBRATION";
    const finalMistakeContext = isSuccess ? null : mistakeContext;

    const SYSTEM_PROMPT = generatePrompt(mode, finalMistakeContext, questContext, code, error);
    
    const userMessage = isSuccess 
      ? `I successfully completed the quest: ${questContext?.title}!`
      : `My code:\n${code}\n\nThe error/mismatch I got:\n${error}\n\nPlease explain exactly what I did wrong!`;

    try {
      const chatCompletion = await groq.chat.completions.create({
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userMessage }
        ],
        model: "llama-3.1-8b-instant",
        temperature: 0.7,
        max_tokens: 500,
      });

      let text = chatCompletion.choices[0]?.message?.content || "";
      if (!text.trim()) throw new Error("Groq returned an empty string");

      return NextResponse.json({ provider: "groq", explanation: text });
    } catch (groqError) {
      console.warn("Groq failed, failing over to Gemini...", groqError.message);
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash", systemInstruction: SYSTEM_PROMPT });
      const result = await model.generateContent(userMessage);
      const response = await result.response;
      
      let text = response.text() || "";
      if (!text.trim()) throw new Error("Gemini returned an empty string");
      
      return NextResponse.json({ provider: "gemini", explanation: text });
    }
  } catch (globalError) {
    console.error("AI Engine Failure:", globalError);
    return NextResponse.json({ 
      error: `AI Engines are sleeping/overloaded right now 😭 (Rate Limit). Try again in a minute!\nSystem Error: ${globalError.message}` 
    }, { status: 500 });
  }
}