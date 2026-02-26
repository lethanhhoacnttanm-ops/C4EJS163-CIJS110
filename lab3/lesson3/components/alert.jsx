import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHighlighter } from '@fortawesome/free-solid-svg-icons';
import {faPaperclip} from '@fortawesome/free-solid-svg-icons';
import {faFlag} from '@fortawesome/free-solid-svg-icons';
import { faClock } from '@fortawesome/free-solid-svg-icons';
 


const alert = ({title, content, authors, countAttach, timevn}) => {
     return (
        <div className='all-info'>
             <div className='title'>
                   <p>{title}</p>
                   <FontAwesomeIcon icon={faHighlighter} />
             </div>

             <div className='content'>
                   <p>{content}</p>
             </div>
             
             <div className='authors'>
                   <span>{authors}</span>
             </div>

             <div className='show-time'>

                <div className='center-div'>
                  <div className='show-attachment'>
                       <span><FontAwesomeIcon icon={faPaperclip} /></span>
                       <span>{countAttach}</span>
                  </div>
                  <div className='show-flag'>
                       <span><FontAwesomeIcon icon={faFlag} /></span>
                  </div>
                  <div className='show-clock-time'>
                       <span><FontAwesomeIcon icon={faClock} /></span>
                       <p>{timevn}</p>
                  </div>

                </div>
             </div>
        </div>
     )
}

export default alert