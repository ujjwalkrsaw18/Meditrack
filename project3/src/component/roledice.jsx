import styled from "styled-components";
import { useState } from "react";

function RollDice() {
  const [currentDice, setCurrentDice] = useState(1);

  const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };

  const rollDice = () => {
    const randomNumber = generateRandomNumber(1, 7);
    setCurrentDice(randomNumber);
  };

  return (
    <DiceContainer>
      <div className="dice" onClick={rollDice}>
        <img src={`/dice_${currentDice}.png`} alt="dice" />
        <p>Click on Dice to Roll</p>
      </div>
    </DiceContainer>
  );
}

export default RollDice;

const DiceContainer = styled.div`
  .dice {
    display: flex;
    flex-direction: column;
    margin-top: 40px;
    align-items: center;
    cursor: pointer;
  }
`;
