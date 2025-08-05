import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true, // For demonstration purposes
});

// We'll now have a function specifically for explaining code
export const explainCode = async (code: string): Promise<string> => {
    try {
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo", // You can use a different model
            messages: [{
                role: "system",
                content: "You are a helpful assistant that explains code in a clear and concise manner. Provide a high-level overview and then a line-by-line breakdown if appropriate."
            }, {
                role: "user",
                content: `Explain the following code:\n\n\`\`\`\n${code}\n\`\`\``
            }],
            max_tokens: 500, // Increased token limit for detailed explanations
        });

        const explanation = completion.choices[0]?.message?.content || "No explanation found.";
        return explanation;
    } catch (error) {
        console.error("Error calling OpenAI API:", error);
        return "An error occurred while generating the explanation.";
    }
};
