import { useState } from "react";
import StartButton from "./components/startButton";
import AvatarPlayer from "./components/avatarPlayer";

function App() {
  const [started, setStarted] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: 40 }}>
      {!started && <StartButton onStart={() => setStarted(true)} />}
      {started && <AvatarPlayer />}
    </div>
  );
}

export default App;
