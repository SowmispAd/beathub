import { useEffect } from "react";
import socket from "./socket";

function App() {

  useEffect(() => {

    socket.emit("sendMessage", "Hello from BeatHub");

    socket.on("receiveMessage", (msg) => {
      console.log("Message received:", msg);
    });

  }, []);

  return (
    <div>
      <h1>BeatHub</h1>
    </div>
  );
}

export default App;