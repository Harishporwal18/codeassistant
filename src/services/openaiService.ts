import OpenAI from "openai";

const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true, // For demonstration purposes
});
interface PromptOptions {
    role: string;
    verbosity: string;
    focus: string;
}


// We'll now have a function specifically for explaining code
export const explainCode = async (code: string, options: PromptOptions): Promise<string> => {
    try {

        let systemMessageContent = "You are a helpful and professional code assistant.";
        if (options.role === 'senior-engineer') {
            systemMessageContent += " Your task is to act as a senior software engineer. Provide a professional, concise overview and then a detailed breakdown.";
        } else if (options.role === 'technical-writer') {
            systemMessageContent += " Your task is to act as a technical writer. Explain the code clearly, focusing on readability and maintainability. Format your response with clear headings.";
        } else if (options.role === 'beginner-teacher') {
            systemMessageContent += " Your task is to act as a teacher for a beginner. Use simple language and break down complex concepts step-by-step.";
        }

        // Add instructions for verbosity
        if (options.verbosity === 'concise') {
            systemMessageContent += " Keep the explanation concise and to the point.";
        } else if (options.verbosity === 'detailed') {
            systemMessageContent += " Provide a detailed explanation, including line-by-line comments.";
        }

        // Add instructions for focus
        if (options.focus === 'bugs') {
            systemMessageContent += " Your top priority is to identify and explain any potential bugs or security vulnerabilities.";
        } else if (options.focus === 'performance') {
            systemMessageContent += " Your top priority is to suggest potential performance improvements.";
        }
        await new Promise(resolve => setTimeout(resolve, 2000));
        const completion = await openai.chat.completions.create({
            model: "gpt-3.5-turbo", // You can use a different model
            messages: [{
                role: "system",
                content: systemMessageContent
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
