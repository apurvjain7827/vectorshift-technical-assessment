import { BaseNode } from "./BaseNode";

export const EmailNode = ({ id }) => {
  return (
    <BaseNode
      title="Email"
      inputs={[
        {
          id: `${id}-content`,
        },
      ]}
      outputs={[
        {
          id: `${id}-status`,
        },
      ]}
    >
      <div>📧 Send Email</div>
    </BaseNode>
  );
};