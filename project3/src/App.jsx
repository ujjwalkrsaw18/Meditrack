import { useState } from "react";
import Gameplay from "./component/Gameplay";
import Start from "./component/startgame";

function App() {
  const [isGameStarted, setIsGameStarted] = useState(false);

  const toggleGameplay = () => {
    setIsGameStarted((prev) => !prev);
  };

  return (
    <>
      {isGameStarted ? (
        <Gameplay />
      ) : (
        <Start toggle={toggleGameplay} />
      )}
    </>
  );
}

export default App;
