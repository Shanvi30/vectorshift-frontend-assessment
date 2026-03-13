// outputNode.js
import { useState } from "react";
import { BaseNode } from "./BaseNode";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_"),
  );
  const [outputType, setOutputType] = useState(data?.outputType || "Text");

  return (
    <BaseNode
      id={id}
      title="Output"
      fields={[
        {
          name: "name",
          label: "Name",
          type: "text",
          value: currName,
          onChange: (e) => setCurrName(e.target.value),
        },
        {
          name: "type",
          label: "Type",
          type: "select",
          value: outputType,
          onChange: (e) => setOutputType(e.target.value),
          options: ["Text", "Image"],
        },
      ]}
      inputHandles={[{ id: "value" }]}
    />
  );
};
