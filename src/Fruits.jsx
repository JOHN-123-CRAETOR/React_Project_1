import React, {useState} from 'react';

export default function Fruits(){

    const [fruits, setFruits] = useState([]);
    const [name, setName] = useState("");

    function addFruit(){
        if(name.trim() === ""){
             window.alert("Enter at least a fruit name");
            return;
        }

        if(fruits.includes(name)){
            window.alert("The fruit is alreay in your list");
            setName("");
            return;
        }

        setFruits([...fruits, name]);
        setName("");
        }

    function removeFruit(index){
        const updatedFruit = fruits.filter((_, i) => i !== index);
        setFruits(updatedFruit);
    }

    function clearAllFruits(){
        setFruits([]);
    }
    


return(<div>
    <p>🍇My Favorite Fruits</p>
    <div>
    <input value={name} onChange={(e) => setName(e.target.value)}/>
    <button className="add-Btn"
    onClick={addFruit}>Add Fruit</button>  
    </div>
    {fruits.length === 0 ? (<p>No fruit yet, Add one!</p>): (
        <ol>
            {fruits.map((fruit, index) => (<li key={index}>{fruit}
                <button className="remove-Btn"
                onClick={() => removeFruit(index)}>
                    Reomve fruit</button>
            </li>
            
            ))}
        </ol>

    )}
    {fruits.length > 0 && (
        <>
        <p>You have {fruits.length} favorite fruit</p>
        <button className="clear-Btn"
        onClick={clearAllFruits}>Clear fruits</button>
        </>
    )}
    

       </div>);
}

