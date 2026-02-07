export default function startButton({ onStart }) {
  return (
    <button
      onClick={onStart}
      style={{
        padding: "16px 32px",
        fontSize: 18,
        cursor: "pointer"
      }}
    >
      ▶ Start AI Demo
    </button>
  );
}
