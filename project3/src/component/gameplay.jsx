import styled from "styled-components";
import TotalScore from "./TotalScore";
import NumberSelector from "./NumberSelector";
import RollDice from "./roledice";


function Gameplay() {
    return (
        <MainContainer>
            <div className="topSection">
                <TotalScore />
                <NumberSelector />
            </div>
            <RollDice/>
            
            
            

            
        </MainContainer>
    );
}

export default Gameplay;

const MainContainer = styled.main`
  .topSection {
    display: flex;
    justify-content: space-around;
    align-items: flex-end;
  }

  .diceSection {
    display: flex;
    justify-content: center;
    margin-top: 40px;
  }
`;
