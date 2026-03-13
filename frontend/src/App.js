import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton } from "./submit";

function App() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        width: "100vw",
        overflow: "hidden",
        background: "#0f0f10",
      }}
    >
      <PipelineToolbar />
      <div style={{ flex: 1, minHeight: 0 }}>
        <PipelineUI />
      </div>
      <SubmitButton />
    </div>
  );
}

export default App;
