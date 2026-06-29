import { useState } from "react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../store";

export const OutputNode = ({ id, data }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );

  const [outputType, setOutputType] = useState(
    data?.outputType || "Text"
  );

  const handleNameChange = (e) => {
    const value = e.target.value;
    setCurrName(value);
    updateNodeField(id, "outputName", value);
  };

  const handleTypeChange = (e) => {
    const value = e.target.value;
    setOutputType(value);
    updateNodeField(id, "outputType", value);
  };

  return (
    <BaseNode
      title="Output"
      inputs={[
        {
          id: `${id}-value`,
        },
      ]}
    >
      <label>Name</label>

      <input
        value={currName}
        onChange={handleNameChange}
      />

      <label>Type</label>

      <select
        value={outputType}
        onChange={handleTypeChange}
      >
        <option value="Text">Text</option>
        <option value="Image">Image</option>
      </select>
    </BaseNode>
  );
};