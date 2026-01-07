import { GoogleGenAI, Type, Chat } from "@google/genai";
import { AnalysisResult } from "../types";

// Initialize Gemini Client
// IMPORTANT: process.env.API_KEY is injected by the environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeAlgorithm = async (input: string): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following code or question regarding data structure/algorithm efficiency:
      
      "${input}"
      
      Your goal is to compare the "User's Approach" (implied by the input) vs an "Optimized/Alternative Approach" (standard best practice).
      
      If the input is a question (e.g. "Is list faster than set?"), treat the first item as the "User Approach" and the second as "Alternative".
      If the input is code, analyze its complexity as "User Approach" and suggest a better one as "Alternative".
      
      Provide a JSON response with:
      1. title: Short title of the comparison.
      2. userBigO: Time complexity of the user's input (e.g., "O(n)").
      3. altBigO: Time complexity of the alternative (e.g., "O(1)").
      4. explanation: A concise, markdown-formatted explanation of the difference.
      5. comparisonFactor: A number representing roughly how much faster the alternative is at N=10,000 (e.g., 100 if 100x faster). If User is faster, use a fraction < 1. If equal, use 1.
      6. comparisonText: A punchy summary (e.g., "The Set approach is ~500x faster for large inputs").
      7. suggestion: A short tip on when to use which.
      8. data: An array of 5 objects for N = [10, 50, 100, 500, 1000]. Each object must have "n" (input size), "userOps" (estimated operations count), and "altOps" (estimated operations count).
      
      For visual clarity in the chart, scale the "ops" values to be reasonable numbers (e.g. for O(n), ops=n; for O(1), ops=1; for O(n^2), ops=n*n/10 - just consistent relative scaling).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            userBigO: { type: Type.STRING },
            altBigO: { type: Type.STRING },
            explanation: { type: Type.STRING },
            comparisonFactor: { type: Type.NUMBER },
            comparisonText: { type: Type.STRING },
            suggestion: { type: Type.STRING },
            data: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  n: { type: Type.NUMBER },
                  userOps: { type: Type.NUMBER },
                  altOps: { type: Type.NUMBER },
                },
                required: ["n", "userOps", "altOps"],
              },
            },
          },
          required: ["title", "userBigO", "altBigO", "explanation", "comparisonFactor", "comparisonText", "data"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from Gemini");
    
    return JSON.parse(text) as AnalysisResult;

  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    throw new Error("Failed to analyze the algorithm. Please try again.");
  }
};

export const createChatSession = (context?: { input: string, result: AnalysisResult }): Chat => {
  let systemInstruction = "You are an expert Computer Science tutor specializing in algorithms, data structures, and Big O notation. Keep your responses concise, friendly, and educational. Use Markdown for code snippets.";

  if (context) {
    systemInstruction += `\n\nContext: The user has just performed an analysis on the following code/question:
    "${context.input}"
    
    The analysis result was:
    Title: ${context.result.title}
    User Complexity: ${context.result.userBigO}
    Optimized Complexity: ${context.result.altBigO}
    Explanation: ${context.result.explanation}
    
    Use this context to answer follow-up questions from the user.`;
  }

  return ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction,
    },
  });
};