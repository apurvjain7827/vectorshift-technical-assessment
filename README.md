# VectorShift Frontend Technical Assessment

This repository contains my submission for the VectorShift Frontend Technical Assessment.

## Tech Stack

### Frontend

* React
* React Flow
* Zustand

### Backend

* FastAPI
* Python

---

# Features Implemented

## Part 1 – Node Abstraction

Implemented a reusable `BaseNode` component to eliminate duplicated code across node implementations.

### Existing Nodes

* Input Node
* Output Node
* LLM Node
* Text Node

### Additional Nodes

* API Node
* Database Node
* Email Node
* Delay Node
* Condition Node

The abstraction centralizes:

* Shared node layout
* Header styling
* Handle rendering
* Card styling

This significantly reduces boilerplate and makes adding new node types straightforward.

---

## Part 2 – Styling

Improved the overall UI by:

* Modern card-based node design
* Improved toolbar layout
* Enhanced submit button
* Better spacing and typography
* Consistent styling across all nodes

---

## Part 3 – Text Node Logic

Enhanced the Text Node with:

### Dynamic Resizing

* Automatically adjusts width based on the longest line of text.
* Automatically adjusts height as additional lines are entered.

### Variable Detection

Variables enclosed within double curly braces are automatically detected.

Example:

```text
Hello {{name}}

Welcome {{company}}
```

Generates input handles for:

* name
* company

Duplicate variables are automatically ignored.

---

## Part 4 – Backend Integration

The frontend sends the complete pipeline to the backend on submission.

The backend:

* Counts total nodes
* Counts total edges
* Determines whether the graph forms a Directed Acyclic Graph (DAG) using Kahn's Algorithm

The frontend displays a summary including:

* Number of nodes
* Number of edges
* DAG validation result

---

# Running the Project

## Frontend

```bash
cd frontend
npm install
npm start
```

Runs on:

```
http://localhost:3000
```

---

## Backend

Create a virtual environment:

```bash
python -m venv venv
```

Activate it:

### Windows

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install fastapi uvicorn python-multipart
```

Start the backend:

```bash
python -m uvicorn main:app --reload
```

Runs on:

```
http://127.0.0.1:8000
```

---

# Project Structure

```
frontend/
├── src/
│   ├── nodes/
│   │   ├── BaseNode.js
│   │   ├── inputNode.js
│   │   ├── outputNode.js
│   │   ├── textNode.js
│   │   ├── llmNode.js
│   │   ├── apiNode.js
│   │   ├── databaseNode.js
│   │   ├── emailNode.js
│   │   ├── delayNode.js
│   │   └── conditionNode.js
│   ├── ui.js
│   ├── toolbar.js
│   ├── store.js
│   └── submit.js
│
backend/
└── main.py
```

---

# Notes

* The application supports drag-and-drop pipeline creation.
* Text nodes dynamically create input handles from template variables.
* Pipeline validation is performed on the backend before displaying the summary.
