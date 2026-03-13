# VectorShift Frontend Technical Assessment

A drag-and-drop pipeline builder built with React and FastAPI, allowing users to visually create and connect AI workflow nodes.

## 🚀 Features

- **Node Abstraction** — Reusable BaseNode component for consistent node creation
- **9 Node Types** — Input, Output, LLM, Text, Note, Math, API, Filter, Transform
- **Smart Text Node** — Auto-resizes as you type + detects `{{variables}}` and creates dynamic handles
- **Dark Theme UI** — Professional zinc/metallic design with orange accents
- **Pipeline Analysis** — Submit pipeline to backend for node/edge count and DAG validation
- **Responsive Design** — Works across different screen sizes

## 🛠️ Tech Stack

**Frontend:**

- React
- ReactFlow
- Zustand (state management)
- Vanilla CSS

**Backend:**

- Python
- FastAPI
- Uvicorn

## 📁 Project Structure

```
frontend_technical_assessment/
├── frontend/
│   ├── src/
│   │   ├── nodes/
│   │   │   ├── BaseNode.js        # Reusable base node component
│   │   │   ├── customNodes.js     # 5 new custom nodes
│   │   │   ├── inputNode.js
│   │   │   ├── outputNode.js
│   │   │   ├── llmNode.js
│   │   │   └── textNode.js
│   │   ├── App.js
│   │   ├── ui.js
│   │   ├── toolbar.js
│   │   ├── draggableNode.js
│   │   ├── submit.js
│   │   ├── store.js
│   │   └── index.css
│   └── package.json
└── backend/
    └── main.py
```

## ⚙️ Installation & Setup

### Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs on: `http://localhost:3000`

### Backend

```bash
cd backend
pip install fastapi uvicorn python-multipart
uvicorn main:app --reload
```

Backend runs on: `http://127.0.0.1:8000`

## 📋 How to Use

1. **Drag** any node from the toolbar onto the canvas
2. **Connect** nodes by dragging from one handle to another
3. **Text Node** — type `{{variableName}}` to create dynamic input handles
4. **Submit Pipeline** — click the button to analyze your pipeline

## 🔌 API Endpoint

**POST** `/pipelines/parse`

Request:

```json
{
  "nodes": [...],
  "edges": [...]
}
```

Response:

```json
{
  "num_nodes": 3,
  "num_edges": 2,
  "is_dag": true
}
```

## 🧠 Key Implementation Details

### Node Abstraction (Part 1)

Created a `BaseNode` component that accepts `title`, `fields`, `inputHandles` and `outputHandles` as props — eliminating code repetition across all node types.

### Text Node Logic (Part 3)

- **Auto-resize** using `useEffect` that tracks text length and line count
- **Variable detection** using regex `/\{\{([a-zA-Z_][a-zA-Z0-9_]*)\}\}/g`
- Each detected variable creates a new Handle dynamically

### DAG Detection (Part 4)

Backend uses **DFS cycle detection** algorithm — traverses the graph and checks if any back edges exist. If no cycle found → valid DAG.
