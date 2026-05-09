import { GoogleGenerativeAI } from "@google/generative-ai";

const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;

// Check if API key is configured
const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

export const aiService = {
  async generateResponse(message: string, conversationHistory: any[] = []) {
    // If no API key, return helpful error
    if (!genAI) {
      return "⚠️ AI API key not configured. Please add VITE_GOOGLE_API_KEY to your environment variables. Get a free key at https://makersuite.google.com/app/apikey";
    }

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

      // Build conversation context
      let prompt = message;
      if (conversationHistory.length > 0) {
        const context = conversationHistory
          .slice(-6) // Last 6 messages for context
          .map(msg => `${msg.role === 'user' ? 'User' : 'AI'}: ${msg.content}`)
          .join('\n');
        prompt = `Previous conversation:\n${context}\n\nUser: ${message}`;
      }

      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error: any) {
      console.error('Gemini API Error:', error);

      // Helpful error messages
      if (error.message?.includes('API_KEY_INVALID')) {
        return "⚠️ Invalid API key. Please check your VITE_GOOGLE_API_KEY environment variable.";
      }
      if (error.message?.includes('quota')) {
        return "⚠️ API quota exceeded. Please try again later or check your Google Cloud quota.";
      }

      return `⚠️ Failed to get AI response: ${error.message}. Please try again.`;
    }
  },

  async *streamResponse(message: string, conversationHistory: any[] = []) {
    if (!genAI) {
      yield "⚠️ AI API key not configured.";
      return;
    }

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });

      let prompt = message;
      if (conversationHistory.length > 0) {
        const context = conversationHistory
          .slice(-6)
          .map(msg => `${msg.role === 'user' ? 'User' : 'AI'}: ${msg.content}`)
          .join('\n');
        prompt = `Previous conversation:\n${context}\n\nUser: ${message}`;
      }

      const result = await model.generateContentStream(prompt);

      for await (const chunk of result.stream) {
        const text = chunk.text();
        if (text) yield text;
      }
    } catch (error: any) {
      console.error('Gemini Streaming Error:', error);
      yield `⚠️ Error: ${error.message}`;
    }
  }
};