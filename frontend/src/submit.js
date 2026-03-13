// submit.js
import { useState } from "react";
import { useStore } from "./store";
import { shallow } from "zustand/shallow";

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
});

export const SubmitButton = () => {
  const { nodes, edges } = useStore(selector, shallow);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nodes, edges }),
      });
      const data = await response.json();
      setResult({ success: true, ...data });
    } catch (error) {
      setResult({ success: false });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="submit-container">
        <button
          className="submit-btn"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Submit Pipeline"}
        </button>
      </div>

      {/* Custom Modal */}
      {result && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            backdropFilter: "blur(4px)",
          }}
        >
          <div
            style={{
              background: "linear-gradient(180deg, #2a2a2d, #141416)",
              border: "1px solid #3a3a3d",
              borderRadius: "16px",
              padding: "32px",
              minWidth: "340px",
              boxShadow: "0 24px 60px rgba(0,0,0,0.8)",
            }}
          >
            {result.success ? (
              <>
                {/* Header */}
                <div
                  style={{
                    textAlign: "center",
                    marginBottom: "28px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "16px",
                      fontWeight: "700",
                      color: "#f4f4f5",
                      letterSpacing: "0.3px",
                    }}
                  >
                    Pipeline Analysis
                  </div>
                </div>

                {/* Stats */}
                <div
                  style={{
                    display: "flex",
                    gap: "12px",
                    marginBottom: "20px",
                  }}
                >
                  {/* Nodes */}
                  <div
                    style={{
                      flex: 1,
                      background: "#1a1a1d",
                      border: "1px solid #2e2e33",
                      borderRadius: "10px",
                      padding: "16px",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "28px",
                        fontWeight: "700",
                        color: "#f4a05a",
                      }}
                    >
                      {result.num_nodes}
                    </div>
                    <div
                      style={{
                        fontSize: "10px",
                        color: "#71717a",
                        marginTop: "4px",
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                      }}
                    >
                      Nodes
                    </div>
                  </div>

                  {/* Edges */}
                  <div
                    style={{
                      flex: 1,
                      background: "#1a1a1d",
                      border: "1px solid #2e2e33",
                      borderRadius: "10px",
                      padding: "16px",
                      textAlign: "center",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "28px",
                        fontWeight: "700",
                        color: "#f4a05a",
                      }}
                    >
                      {result.num_edges}
                    </div>
                    <div
                      style={{
                        fontSize: "10px",
                        color: "#71717a",
                        marginTop: "4px",
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                      }}
                    >
                      Edges
                    </div>
                  </div>
                </div>

                {/* DAG Status */}
                <div
                  style={{
                    background: result.is_dag
                      ? "rgba(34,197,94,0.08)"
                      : "rgba(239,68,68,0.08)",
                    border: `1px solid ${result.is_dag ? "rgba(34,197,94,0.3)" : "rgba(239,68,68,0.3)"}`,
                    borderRadius: "10px",
                    padding: "14px 16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "24px",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: "11px",
                        color: "#71717a",
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                        marginBottom: "2px",
                      }}
                    >
                      DAG Status
                    </div>
                    <div
                      style={{
                        fontSize: "13px",
                        fontWeight: "600",
                        color: result.is_dag ? "#4ade80" : "#f87171",
                      }}
                    >
                      {result.is_dag
                        ? "Valid DAG — No cycles detected"
                        : "Invalid — Cycles detected"}
                    </div>
                  </div>
                  <div style={{ fontSize: "24px" }}>
                    {result.is_dag ? "✅" : "❌"}
                  </div>
                </div>
              </>
            ) : (
              <div style={{ textAlign: "center", padding: "16px 0" }}>
                <div style={{ fontSize: "36px", marginBottom: "12px" }}>❌</div>
                <div style={{ color: "#f87171", fontWeight: "600" }}>
                  Backend connection failed!
                </div>
                <div
                  style={{
                    color: "#71717a",
                    fontSize: "12px",
                    marginTop: "8px",
                  }}
                >
                  Make sure the backend server is running.
                </div>
              </div>
            )}

            {/* Close Button */}
            <button
              onClick={() => setResult(null)}
              style={{
                width: "100%",
                padding: "10px",
                background: "linear-gradient(180deg, #3a3a3d, #1f1f22)",
                border: "1px solid #5a5a5e",
                borderRadius: "8px",
                color: "#f4f4f5",
                fontSize: "13px",
                fontWeight: "600",
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = "#c2692a";
                e.target.style.color = "#f4a05a";
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = "#5a5a5e";
                e.target.style.color = "#f4f4f5";
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};
