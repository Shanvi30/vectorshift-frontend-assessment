// customNodes.js
import { useState } from "react";
import { BaseNode } from "./BaseNode";

// 1. Note Node - for adding comments/notes to pipeline
export const NoteNode = ({ id, data }) => {
  const [note, setNote] = useState(data?.note || "");
  return (
    <BaseNode
      id={id}
      title="📝 Note"
      fields={[
        {
          name: "note",
          label: "Note",
          type: "text",
          value: note,
          onChange: (e) => setNote(e.target.value),
        },
      ]}
    />
  );
};

// 2. Math Node - performs a math operation
export const MathNode = ({ id, data }) => {
  const [operation, setOperation] = useState(data?.operation || "Add");
  return (
    <BaseNode
      id={id}
      title="Math"
      fields={[
        {
          name: "operation",
          label: "Operation",
          type: "select",
          value: operation,
          onChange: (e) => setOperation(e.target.value),
          options: ["Add", "Subtract", "Multiply", "Divide"],
        },
      ]}
      inputHandles={[
        { id: "a", style: { top: "33%" } },
        { id: "b", style: { top: "66%" } },
      ]}
      outputHandles={[{ id: "result" }]}
    />
  );
};

// 3. API Node - makes an API call
export const ApiNode = ({ id, data }) => {
  const [url, setUrl] = useState(data?.url || "https://api.example.com");
  const [method, setMethod] = useState(data?.method || "GET");
  return (
    <BaseNode
      id={id}
      title="API"
      fields={[
        {
          name: "url",
          label: "URL",
          type: "text",
          value: url,
          onChange: (e) => setUrl(e.target.value),
        },
        {
          name: "method",
          label: "Method",
          type: "select",
          value: method,
          onChange: (e) => setMethod(e.target.value),
          options: ["GET", "POST", "PUT", "DELETE"],
        },
      ]}
      inputHandles={[{ id: "input" }]}
      outputHandles={[{ id: "response" }]}
    />
  );
};

// 4. Filter Node - filters data
export const FilterNode = ({ id, data }) => {
  const [condition, setCondition] = useState(data?.condition || "");
  return (
    <BaseNode
      id={id}
      title="Filter"
      fields={[
        {
          name: "condition",
          label: "Condition",
          type: "text",
          value: condition,
          onChange: (e) => setCondition(e.target.value),
        },
      ]}
      inputHandles={[{ id: "input" }]}
      outputHandles={[
        { id: "true", style: { top: "33%" } },
        { id: "false", style: { top: "66%" } },
      ]}
    />
  );
};

// 5. Transform Node - transforms data format
export const TransformNode = ({ id, data }) => {
  const [format, setFormat] = useState(data?.format || "JSON");
  return (
    <BaseNode
      id={id}
      title="Transform"
      fields={[
        {
          name: "format",
          label: "Format",
          type: "select",
          value: format,
          onChange: (e) => setFormat(e.target.value),
          options: ["JSON", "CSV", "XML", "Text"],
        },
      ]}
      inputHandles={[{ id: "input" }]}
      outputHandles={[{ id: "output" }]}
    />
  );
};
