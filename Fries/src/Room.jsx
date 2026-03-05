import './App.css'
const Room = (props) => 
    {
      return(
    <>
      <div>This is a house is called {props.houseName}</div>

       <div>This is a room {props.name}</div>
      
    </>
    );
  }

export default Room