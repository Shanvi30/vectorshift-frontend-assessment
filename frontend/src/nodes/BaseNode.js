// BaseNode.js
import { Handle, Position } from "reactflow";

export const BaseNode = ({
  id,
  title,
  fields = [],
  inputHandles = [],
  outputHandles = [],
}) => {
  return (
    <div className="base-node">
      {inputHandles.map((handle) => (
        <Handle
          key={handle.id}
          type="target"
          position={Position.Left}
          id={`${id}-${handle.id}`}
          style={handle.style || {}}
        />
      ))}

      <div className="base-node-title">{title}</div>

      <div>
        {fields.map((field) => (
          <div className="base-node-field" key={field.name}>
            <label>{field.label}</label>
            {field.type === "select" ? (
              <select value={field.value} onChange={field.onChange}>
                {field.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type || "text"}
                value={field.value}
                onChange={field.onChange}
              />
            )}
          </div>
        ))}
      </div>

      {outputHandles.map((handle) => (
        <Handle
          key={handle.id}
          type="source"
          position={Position.Right}
          id={`${id}-${handle.id}`}
          style={handle.style || {}}
        />
      ))}
    </div>
  );
};
