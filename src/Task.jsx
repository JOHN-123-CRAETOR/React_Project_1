import React, {useState} from 'react';

export default function Task(){


const [students, setStudents] = useState([]);
const [name, setName] = useState("");


function addStudent(){
    if(name.trim() === ""){
window.alert("Enter at least a student's name");
return;
}
    setStudents([...students, name]);
    setName("");
}

function removeStudent(index){
    const updated = students.filter((_, i) => i !== index);
    setStudents(updated);
}

function clearAll(){
    setStudents([]);
}



return( <div>
    <p>👩‍🎓STUDENT MANAGER</p>
    
    <div>
         <input  value={name}
                 onChange={(e) => setName(e.target.value)}
                 placeholder="Enter student name"/>
         <button onClick={addStudent} 
        className="add-Btn">Add Student</button><br/><br/>
        
    </div>
    {students.length === 0 ? ("No student yet, Add a student"):(
        <ul>
            {students.map((student, index) => (<li key={index}>
                {index + 1}.{student}
                <button onClick={() => removeStudent(index)} className="remove-Btn">Remove</button>

        </li>))}
        </ul>
        
    )}
    {students.length > 0 && (
        <>
        <p>Total students: {students.length}</p>
        <button onClick={clearAll} className="clear-Btn">Clear All</button>
        </>
    )}
        </div>);






}