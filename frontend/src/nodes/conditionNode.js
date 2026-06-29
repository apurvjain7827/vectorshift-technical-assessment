import { BaseNode } from "./BaseNode";

export const ConditionNode = ({ id }) => {
  return (
    <BaseNode
      title="Condition"
      inputs={[
        {
          id: `${id}-input`,
        },
      ]}
      outputs={[
        {
          id: `${id}-true`,
          style: { top: "35%" },
        },
        {
          id: `${id}-false`,
          style: { top: "65%" },
        },
      ]}
    >
      <div>🔀 If / Else</div>
    </BaseNode>
  );
};