// textNode.js
import { useState, useEffect } from "react";
import { Handle, Position } from "reactflow";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const [variables, setVariables] = useState([]);
  const [width, setWidth] = useState(230);
  const [height, setHeight] = useState(100);

  // Extract {{variables}} from text
  useEffect(() => {
    const regex = /\{\{([a-zA-Z_][a-zA-Z0-9_]*)\}\}/g;
    const found = [];
    let match;
    while ((match = regex.exec(currText)) !== null) {
      if (!found.includes(match[1])) {
        found.push(match[1]);
      }
    }
    setVariables(found);
  }, [currText]);

  // Auto resize based on text
  useEffect(() => {
    const lines = currText.split("\n").length;
    const longestLine = Math.max(
      ...currText.split("\n").map((l) => l.length),
      10,
    );
    const newWidth = Math.max(230, Math.min(500, longestLine * 8 + 60));
    const newHeight = Math.max(100, lines * 22 + 90);
    setWidth(newWidth);
    setHeight(newHeight);
  }, [currText]);

  return (
    <div
      className="base-node"
      style={{
        width: `${width}px`,
        minHeight: `${height}px`,
        position: "relative",
      }}
    >
      {/* Dynamic variable handles on left */}
      {variables.map((variable, index) => (
        <Handle
          key={variable}
          type="target"
          position={Position.Left}
          id={`${id}-${variable}`}
          style={{
            top: `${((index + 1) / (variables.length + 1)) * 100}%`,
            background: "#c2692a",
            border: "2px solid #f4a05a",
            width: 10,
            height: 10,
          }}
        />
      ))}

      <div className="base-node-title">Text</div>

      <div className="base-node-field">
        <label>Text</label>
        <textarea
          value={currText}
          onChange={(e) => setCurrText(e.target.value)}
          rows={Math.max(3, currText.split("\n").length)}
          style={{
            width: "100%",
            padding: "6px 10px",
            borderRadius: "6px",
            border: "1px solid #3a3a3d",
            background: "#111113",
            color: "#e4e4e7",
            fontSize: "12px",
            outline: "none",
            resize: "none",
            fontFamily: "inherit",
            lineHeight: "1.6",
            overflow: "hidden",
          }}
        />
      </div>

      {/* Variable name labels */}
      {variables.map((variable, index) => (
        <div
          key={`label-${variable}`}
          style={{
            position: "absolute",
            left: "-60px",
            top: `${((index + 1) / (variables.length + 1)) * 100}%`,
            transform: "translateY(-50%)",
            fontSize: "9px",
            color: "#f4a05a",
            fontWeight: "600",
            whiteSpace: "nowrap",
            pointerEvents: "none",
            background: "#1a0f05",
            padding: "2px 5px",
            borderRadius: "3px",
            border: "1px solid #c2692a",
          }}
        >
          {variable}
        </div>
      ))}

      {/* Output handle on right */}
      <Handle
        type="source"
        position={Position.Right}
        id={`${id}-output`}
        style={{
          background: "#4b4b4e",
          border: "2px solid #8a8a8e",
          width: 10,
          height: 10,
        }}
      />
    </div>
  );
};
