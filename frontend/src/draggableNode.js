export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify({ nodeType })
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      draggable
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      style={{
        cursor: "grab",
        minWidth: "110px",
        height: "60px",
        borderRadius: "10px",
        border: "1px solid #D1D5DB",
        background: "#1E293B",
        color: "#fff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontWeight: 600,
        fontSize: "14px",
        transition: "all 0.2s ease",
        boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
        userSelect: "none",
      }}
    >
      {label}
    </div>
  );
};