 
  import Groq from "groq-sdk";

// Initialize Groq with your API key from .env
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function analyzeImage(base64Image, mimeType) {
    try {
        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: "user",
                    content: [
                        {
                            type: "text",
                            text: "Describe what you see in this image clearly. If there is text, extract it. Keep it concise."
                        },
                        {
                            type: "image_url",
                            image_url: {
                                // Groq requires the base64 string to be formatted as a data URL
                                url: `data:${mimeType};base64,${base64Image}`
                            }
                        }
                    ]
                }
            ],
            max_tokens: 500,
            // Llama 3.2 vision model
           model: "qwen/qwen3.8-27b",
        });

        // Return the text description from the AI
        return chatCompletion.choices[0].message.content;
    } catch (error) {
        console.error("Groq AI Error:", error);
        throw error;
    }
}