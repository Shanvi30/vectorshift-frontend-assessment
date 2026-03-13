// llmNode.js
import { BaseNode } from "./BaseNode";

export const LLMNode = ({ id, data }) => {
  return (
    <BaseNode
      id={id}
      title="LLM"
      fields={[
        {
          name: "info",
          label: "Info",
          type: "text",
          value: "This is a LLM.",
          onChange: () => {},
        },
      ]}
      inputHandles={[
        { id: "system", style: { top: "33%" } },
        { id: "prompt", style: { top: "66%" } },
      ]}
      outputHandles={[{ id: "response" }]}
    />
  );
};
