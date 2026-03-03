import React from "react";


const menubar = ({thisCatgory}) => {
    return (
        <div className="this-menu">
            <button style={ {padding:10}} onClick={() => thisCatgory('Phone')}>Phone</button>
            <button style={ {padding:10}} onClick={() => thisCatgory('Tablet')}>Tablet</button>
            <button style={ {padding:10}} onClick={() => thisCatgory('TV')}>TV</button>
            <button style={ {padding:10}} onClick={() => thisCatgory('All product')}>All</button>

        </div>
    )
}

export default menubar