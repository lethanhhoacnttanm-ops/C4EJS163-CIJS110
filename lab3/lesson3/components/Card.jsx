import React from "react";

const cards = (props) => {

        
    

    return (
        <div className="card-item">
            <p>Toi ten: {props.name}</p>
            <p>Hoc lop: {props.learningClass}</p>
            <p>{props.slogan || "Quyết tâm thành thạo ReactJs"}</p>
        </div>
    )
}

export default cards