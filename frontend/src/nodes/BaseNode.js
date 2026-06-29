// BaseNode.js
import { Handle, Position } from "reactflow";

const defaultContainerStyle = {
  minWidth: 240,
  minHeight: 120,
  border: "1px solid #E2E8F0",
  borderRadius: 12,
  background: "#FFFFFF",
  boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
  overflow: "hidden",
};

const headerStyle = {
  padding: "10px 14px",
  fontWeight: 600,
  fontSize: 14,
  borderBottom: "1px solid #eee",
  background: "#F8FAFC",
};

const bodyStyle = {
  padding: "12px",
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

export const BaseNode = ({
  title,
  children,
  inputs = [],
  outputs = [],
  style = {},
}) => {
  return (
    <div style={{ ...defaultContainerStyle, ...style }}>
      {inputs.map((handle) => (
        <Handle
          key={handle.id}
          type="target"
          position={Position.Left}
          id={handle.id}
          style={{
            width: 10,
            height: 10,
            background: "#2563EB",
            border: "2px solid white",
            ...handle.style,
          }}
        />
      ))}

      {outputs.map((handle) => (
        <Handle
          key={handle.id}
          type="source"
          position={Position.Right}
          id={handle.id}
          style={handle.style}
        />
      ))}

      <div style={headerStyle}>{title}</div>

      <div style={bodyStyle}>{children}</div>
    </div>
  );
};
