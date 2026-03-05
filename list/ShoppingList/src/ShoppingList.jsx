import "./App.css";
import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";


// Creating a Grocery class to do all of the list building 
function Grocery() 
{

    // setting the item
    
    const [item , itemType] = useState(''); 
   
    //Creating the list
    
    const [list , createList] = useState([])
    
    //Creating id's to make the removal function easier to implement
    const [newId, createNewId] = useState(1)

    function handleChange(e)
    {
        itemType(e.target.value);
        
    }

    function handlesubmit(e){
        e.preventDefault();
        //getting items to put into the list
        const newItem = { item };
        //pushing items into list
        list.push({name:item , id:newId});
        createNewId(newId + 1);
        createList(list);

        
    }
    //deleting item
    function deleteItem(id)
    {
        const newList = list.filter(listItem => listItem.id !== id);
        createList(newList);
    }

    return (
        //the textbox
        <>
        <form onSubmit={handlesubmit}>
            <label>Enter an item</label>
            <div>
            <input type="text" value={item}
                onChange={(e) => itemType(e.target.value)}/>
            <button type="submit">+</button>
        </div>
        </form>
        <ul className="grocery_list">
        {list.map((listItem) => (
            <li className="list_item" key={listItem.id}>
                {listItem.name}
                <button className="deleteButton" onClick={() => deleteItem(listItem.id)}>DELETE</button>
            </li>
        ))}
         </ul>
        </>
    );

    
}
export default Grocery;