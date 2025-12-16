import MessageCard from "./MessageCard";

function App() {
  return (
    <div style={{ display: "flex", gap: "15px", padding: "20px" }}>
      <MessageCard
        title="Welcome"
        message="This is a reusable Message Card component."
      />

      <MessageCard
        title="React Props"
        message="Props help pass data to components."
      />

      <MessageCard
        title="Reusable UI"
        message="Same component, different content!"
      />

      <MessageCard
        title="Vite + React"
        message="Fast development with Vite."
      />
    </div>
  );
}

export default App;
