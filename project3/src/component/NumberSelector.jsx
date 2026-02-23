import styled from "styled-components";
import { useState } from "react";

function NumberSelector() {
    const arrNumber = [1, 2, 3, 4, 5, 6];
    const [selectedNumber, setSelectedNumber] = useState();

    return (
        <NumberSelectorContainer>
            <div className="flex">
                {arrNumber.map((value) => (
                    <Box
                        key={value}
                        isSelected={value === selectedNumber}
                        onClick={() => setSelectedNumber(value)}
                    >
                        {value}
                    </Box>
                ))}
            </div>
            <p>Select Number</p>
        </NumberSelectorContainer>
    );
}

export default NumberSelector;

const NumberSelectorContainer = styled.div`
display: flex;
flex-direction: column;
align-items: end;

  .flex{
  display: flex;
  gap: 24px;
}
  p{
    font-size: 24px;
    font-weight: 700;
     
  }
     
`;

const Box = styled.div`
  width: 72px;
  height: 72px;
  border: 2px solid black;
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 25px;
  cursor: pointer;

  background-color: ${(props) =>
        props.isSelected ? "black" : "white"};
  color: ${(props) =>
        props.isSelected ? "white" : "black"};
`;
