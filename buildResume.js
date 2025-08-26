import React from "react";

function buildResume() {
    const handleClick = () => {
        alert('Button clicked!');
    }

}; 

return (
    <div>
        <h1>Resume Builder Route</h1>
        <button onClick={handleClick}>Build Resume</button>

    </div>

    ); 


export default buildResume; 