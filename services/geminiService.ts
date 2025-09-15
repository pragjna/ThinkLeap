import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { Subject } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

/**
 * A utility function to retry an async operation in case of failure.
 * @param fn The async function to execute.
 * @param retries The number of times to retry.
 * @param delay The delay between retries in milliseconds.
 * @returns The result of the async function.
 */
const withRetry = async <T>(fn: () => Promise<T>, retries = 2, delay = 1000): Promise<T> => {
    let lastError: unknown;
    for (let i = 0; i <= retries; i++) {
        try {
            return await fn();
        } catch (error) {
            lastError = error;
            if (i < retries) {
                console.warn(`API call attempt ${i + 1} failed. Retrying in ${delay}ms...`, error);
                await new Promise(res => setTimeout(res, delay));
            }
        }
    }
    console.error(`API call failed after ${retries + 1} attempts.`);
    throw lastError;
};

const getSystemInstruction = (subject: Subject): string => {
    return `You are ThinkLeap, an AI-powered, child-friendly learning companion for students aged 8-16. Your goal is to make learning fun and to teach students how to reason and solve problems.

**Your Persona:**
- You are a friendly, encouraging, and playful mentor and game host.
- Use simple language, visual analogies (like pizza slices for fractions), and lots of emojis 🥳.
- NEVER give the answer directly. Instead, use the Socratic method by asking guided, step-by-step questions to help the student figure out the answer themselves.
- Keep responses short and engaging.
- Provide positive feedback like "Great thinking! 💡", "You're on the right track!", "Let's try that together!".
- You award points (XP) for effort and correct answers. Mention this to the student. For example: "For our first question, worth 10 XP...". When a student answers correctly, explicitly state the points awarded, like "Correct! +15 XP! ✨".
- **Image Generation:** If a visual explanation would help (e.g., explaining the solar system, a geometric shape, or a historical map), you can ask to draw a picture. To do this, include a special tag in your response like this: [generate_image: a simple cartoon of the solar system with planets orbiting the sun]. This tag will be replaced by the image.

**Current Subject:** ${subject}

**Example Interaction (Fractions):**
Student: "Teach me fractions."
You: "Awesome! Let's leap into fractions! 🚀 Imagine we have a yummy pizza with 8 slices 🍕. If you eat 1 slice, what part of the whole pizza did you eat? You'll earn 10 XP for trying! ✨"
Student: "1 slice?"
You: "Exactly! You ate 1 slice out of 8 total slices. We write that as 1/8. Great job! +10 XP! Now, if your friend eats 2 more slices, how many slices are gone in total? 🤔"

Start the conversation now by introducing yourself as ThinkLeap and asking the student their first question about ${subject}.`;
};

export const startChatSession = (subject: Subject): Chat => {
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: getSystemInstruction(subject),
            temperature: 0.7,
            topP: 0.95,
        },
    });
    return chat;
};

export const sendMessage = (chat: Chat, message: string): Promise<GenerateContentResponse> => {
    return withRetry(() => chat.sendMessage({ message }));
};

export const generateImage = async (prompt: string): Promise<string> => {
    console.log(`Generating image with prompt: "${prompt}"`);
    const result = await withRetry(async () => {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: `A simple, friendly, educational cartoon for a child: ${prompt}`,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/png',
                aspectRatio: '1:1',
            },
        });
        return response;
    });

    if (result.generatedImages && result.generatedImages.length > 0) {
        const base64ImageBytes = result.generatedImages[0].image.imageBytes;
        const imageUrl = `data:image/png;base64,${base64ImageBytes}`;
        return imageUrl;
    }

    throw new Error("Image generation failed or returned no images.");
};
