import OpenAI from "openai";

export const generateTasks = async (text) => {
  try {
    if (!process.env.OPENAI_API_KEY) {
      throw new Error("OPENAI_API_KEY não definida");
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
Transforme a frase em tarefas organizadas.

Regras:
- Tarefas importantes ou urgentes → prioridade alta
- Tarefas normais → prioridade média
- Tarefas simples → prioridade baixa

Responda EXATAMENTE neste formato:
[
  { "task": "nome da tarefa", "priority": "alta | média | baixa" }
]

Sem explicações.
`
        },
        {
          role: "user",
          content: text
        }
      ]
    });

    let content = response.choices[0].message.content;

    content = content.replace(/```json|```/g, "").trim();

    return JSON.parse(content);

  } catch (error) {
    console.error("Erro na IA:", error.message);

    return [
      { task: "Erro ao gerar tarefas", priority: "baixa" }
    ];
  }
};