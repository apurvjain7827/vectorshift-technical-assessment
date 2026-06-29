import { BaseNode } from "./BaseNode";

export const ApiNode = ({ id }) => {
  return (
    <BaseNode
      title="API"
      inputs={[
        {
          id: `${id}-request`,
        },
      ]}
      outputs={[
        {
          id: `${id}-response`,
        },
      ]}
    >
      <div>🌐 REST API Call</div>
    </BaseNode>
  );
};