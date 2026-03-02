import React,{ useState} from 'react';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Todolist from './TodoList';

const Searching = () => {
    return (
        <div className='navbar-header-search'>
              <div className='searching-items'>
                   <span><FontAwesomeIcon icon={faMagnifyingGlass} /></span>
                   <input type="search" placeholder='Search items' id='search-item' />
              </div>

              <div className='addnew-items'>
                <button id='btn-addnew'>New item</button>
              </div>
        </div>
    )
}

export default Searching;