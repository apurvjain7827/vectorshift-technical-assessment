import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nodes,
          edges,
        }),
      });

      const data = await response.json();

      alert(`
✅ Pipeline Parsed Successfully

📦 Nodes : ${data.num_nodes}
🔗 Edges : ${data.num_edges}
🌳 DAG : ${data.is_dag ? "Yes" : "No"}
`);
    } catch (err) {
      console.error(err);
      alert("Unable to parse pipeline.");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: 20,
      }}
    >
      <button
        style={{
          background: "#2563EB",
          color: "white",
          padding: "10px 22px",
          borderRadius: 8,
          border: "none",
          cursor: "pointer",
          fontWeight: 600,
        }}
        onClick={handleSubmit}
      >
        Submit
      </button>
    </div>
  );
};
