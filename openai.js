// Example using Node.js with the 'openai' library
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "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"
});

// Now you can make API calls using the 'openai' object
async function getChatbotResponse(prompt) {
  try {
    const completion = await openai.chat.completions.create({
      messages: [{ role: "system", content: "You are a helpful assistant." }, { role: "user", content: prompt }],
      model: "gpt-4", // Or whichever model you are using
    });
    return completion.choices[0].message.content;
  } catch (error) {
    console.error("Error calling OpenAI API:", error);
    return "Sorry, I am unable to answer that right now.";
  }
}

// Example usage
getChatbotResponse("What is the capital of France?").then(response => {
  console.log(response); // "The capital of France is Paris."
});