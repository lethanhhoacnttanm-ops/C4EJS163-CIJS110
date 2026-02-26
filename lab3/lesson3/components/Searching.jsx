import React  from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

const Searching = () => {
    return (
        <div className="adding-bar">
            <div className="search-active">
                <span><FontAwesomeIcon icon={faMagnifyingGlass} /></span>
                <input type="search" id="search-1" placeholder="Search items"/>
            </div>

            <div className="new-items">
                <button>New item</button>
            </div>
        </div>
    )
}

export default Searching