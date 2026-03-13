// toolbar.js
import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  return (
    <div className="toolbar">
      <span className="toolbar-title">VectorShift</span>

      <div className="toolbar-nodes">
        <DraggableNode type="customInput" label="Input" className="input" />
        <DraggableNode type="llm" label="LLM" className="llm" />
        <DraggableNode type="customOutput" label="Output" className="output" />
        <DraggableNode type="text" label="Text" className="text" />
        <DraggableNode type="note" label="Note" className="note" />
        <DraggableNode type="math" label="Math" className="math" />
        <DraggableNode type="api" label="API" className="api" />
        <DraggableNode type="filter" label="Filter" className="filter" />
        <DraggableNode
          type="transform"
          label="Transform"
          className="transform"
        />
      </div>
    </div>
  );
};
