import { ai } from './gemini-setup.js'

async function summarize(content) {
  const prompt = `You will receive a variable called CONTENT, which contains text from the user's current page.

Task:

1. Make a really short description about what the text talks about.
2. Start with "Puntos importantes:\n" and summarize in **3 short bullets max**, highlighting **keywords in bold**.
3. Include a short "Es relevante si ..." line at the end explaining when the content matters.
4. Keep it very concise and easy to scan.
5. Use Markdown formatting.

CONTENT: ${content}`

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      thinkingConfig: {
        thinkingBudget: 0, // Disables thinking
      }
    }
  })

  return response.text
}

export { summarize }

