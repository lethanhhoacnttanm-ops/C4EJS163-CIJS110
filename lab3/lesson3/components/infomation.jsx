import React, {useState} from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {faPencil} from '@fortawesome/free-solid-svg-icons'
import {faLink} from '@fortawesome/free-solid-svg-icons'
import {faFlag} from '@fortawesome/free-solid-svg-icons';
import {faClock} from '@fortawesome/free-solid-svg-icons';

const info = ({title, content, authors, flag, attachcount, time}) => {

    const hasAttachments = attachcount && attachcount !=="0" && attachcount !=="";

    const hasContent = content ===  "";
    return (
        <div className='form-info'>
            <div className='title-name'>
                <p>{title}</p>
                <span><FontAwesomeIcon icon={faPencil} /></span>
            </div>

            <div className='content'>
                <p>{!hasContent ? content : ''}</p>
            </div>

            <div className='authors'>
                <span>{authors}</span>
            </div>

            <div className='flag'>
                <div className={`flag-attach ${!hasAttachments ? 'is-empty' : ''}`}>
                    <span><FontAwesomeIcon icon={faLink} /></span>
                    {hasAttachments && <p>{attachcount}</p>}
                </div>
                <div className='flag-flag'>
                    <span style={{color: flag}}><FontAwesomeIcon icon={faFlag} /></span>
                </div>
                <div className='flag-time'>
                    <span><FontAwesomeIcon icon={faClock} /></span>
                    <p>{time}</p>
                </div>
            </div>
        </div>
    )
}

export default info;