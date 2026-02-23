import styled from "styled-components";


function Start({toggle}) {
  return (
    <Container>
        <img src="/public/dice.png" alt="startgame" />
        <div className="content">
            <h1>Dice Game</h1>
            <Button onClick={toggle}>Play Now</Button>
        </div>
        
    </Container>
  );
}

export default Start;
const Container = styled.div`
max-width:1180px;
display:flex;
margin:0 auto;
align-items:center;

.content {h1{
    font-size:96px;
    white-space:nowrap;

}
}
`;
const Button=styled.button`
background-color:black;
color:white;
border-radius:8px;
padding:10px 15px;
width:200px;
font-size:16px;
border:1px solid transparent;
transition:0.5s ease-in;

&:hover{
background-color:white;
color:black;
border:1px solid black;
transition:0.3s ease-in;
}
`;
