import { useMemo, useState } from "react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../store";

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const [currText, setCurrText] = useState(data?.text || "{{input}}");

  const handleTextChange = (e) => {
    const value = e.target.value;
    setCurrText(value);
    updateNodeField(id, "text", value);
  };

  // Extract {{variable}}
  const variables = useMemo(() => {
    const regex = /{{\s*([a-zA-Z_$][\w$]*)\s*}}/g;

    const matches = [];
    let match;

    while ((match = regex.exec(currText)) !== null) {
      matches.push(match[1]);
    }

    return [...new Set(matches)];
  }, [currText]);

  const longestLine = Math.max(
    ...currText.split("\n").map((line) => line.length),
  );

  const width = Math.max(240, longestLine * 8);

  // Dynamic height
  const rows = Math.max(3, currText.split("\n").length);

  return (
    <BaseNode
      title="Text"
      inputs={variables.map((variable, index) => ({
        id: `${id}-${variable}`,
        style: {
          top: `${((index + 1) * 100) / (variables.length + 1)}%`,
        },
      }))}
      outputs={[
        {
          id: `${id}-output`,
        },
      ]}
      style={{
        width,
      }}
    >
      <textarea
        value={currText}
        onChange={handleTextChange}
        rows={rows}
        style={{
          resize: "none",
          width: "100%",
          minHeight: "70px",
          fontSize: "14px",
          padding: "8px",
          boxSizing: "border-box",
        }}
      />
    </BaseNode>
  );
};
