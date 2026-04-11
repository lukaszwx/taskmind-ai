import { useState } from "react";

function App() {
  const [text, setText] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleGenerate = async () => {
  try {
    console.log("entrou na função");

    const response = await fetch(
      "https://taskmind-api.onrender.com/tasks/smart",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      }
    );

    console.log("STATUS:", response.status);

    const data = await response.json();

    console.log("DATA:", data);

    setTasks(Array.isArray(data) ? data : []);
  } catch (error) {
    console.error("ERRO:", error);
    setTasks([]);
  }
};

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: 40,
      }}
    >
      <h1 style={{ fontSize: 32 }}>🧠 TaskMind</h1>

      <div style={{ marginTop: 20 }}>
        <input
          type="text"
          placeholder="Digite sua tarefa..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{
            padding: 10,
            width: 300,
            borderRadius: 8,
            border: "none",
            marginRight: 10,
          }}
        />

   <button
  onClick={() => {
    console.log("CLIQUE FUNCIONANDO");
    handleGenerate();
  }}
>
  Gerar
</button>
      </div>

      <div style={{ marginTop: 30, width: 320 }}>
        {tasks.map((task, index) => {
          const priority = task.priority?.toLowerCase().trim();

          return (
            <div
              key={task._id || index}
              style={{
                background:
                  priority === "alta"
                    ? "#7f1d1d"
                    : priority === "média"
                    ? "#78350f"
                    : "#14532d",
                padding: 15,
                borderRadius: 10,
                marginBottom: 10,
                border: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <strong>{task.title}</strong>

              <p
                style={{
                  color:
                    priority === "alta"
                      ? "#ef4444"
                      : priority === "média"
                      ? "#facc15"
                      : "#22c55e",
                }}
              >
                Prioridade: {task.priority}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;