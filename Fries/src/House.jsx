import './App.css'
import Room from '/Users/jonathanmoore/CS491SPRING/Fries/src/Room.jsx'
const House = (props) => 
    {
      return(
    <>
      <Room name={'Jon'} houseName={props.name}></Room>
      
    </>
    );
  }

export default House