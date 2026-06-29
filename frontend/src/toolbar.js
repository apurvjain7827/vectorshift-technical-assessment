import { DraggableNode } from "./draggableNode";

const nodes = [
  { type: "customInput", label: "📥 Input" },
  { type: "llm", label: "🤖 LLM" },
  { type: "customOutput", label: "📤 Output" },
  { type: "text", label: "📝 Text" },
  { type: "api", label: "🌐 API" },
  { type: "database", label: "🗄 Database" },
  { type: "email", label: "📧 Email" },
  { type: "delay", label: "⏳ Delay" },
  { type: "condition", label: "🔀 Condition" },
];

export const PipelineToolbar = () => {
  return (
    <div
      style={{
        padding: "16px 24px",
        background: "#ffffff",
        borderBottom: "1px solid #E5E7EB",
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
    >
      <h3
        style={{
          margin: "0 0 16px",
          color: "#1F2937",
          fontSize: "18px",
          fontWeight: 600,
        }}
      >
        Workflow Nodes
      </h3>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        {nodes.map((node) => (
          <DraggableNode
            key={node.type}
            type={node.type}
            label={node.label}
          />
        ))}
      </div>
    </div>
  );
};