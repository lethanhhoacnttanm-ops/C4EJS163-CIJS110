import React from 'react'; 
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const Searching = ({ value, onSearchchange, onOpenModal }) => {
    return (
        <div className='navbar-header-search'>
              <div className='searching-items'>
                   <span><FontAwesomeIcon icon={faMagnifyingGlass} /></span>
                   <input 
                        type="search" 
                        placeholder='Search items' 
                        id='search-item' 
                        onChange={(e) => onSearchchange(e.target.value)} 
                        value={value} 
                   />
              </div>

              <div className='addnew-items'>
                <button id='btn-addnew' onClick={onOpenModal}>New item</button>
              </div>
        </div>
    )
}

export default Searching;