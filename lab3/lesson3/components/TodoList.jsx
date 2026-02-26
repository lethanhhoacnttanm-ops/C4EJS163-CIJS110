import React  from "react";
import Alert from "./alert";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus, faAngleDown } from '@fortawesome/free-solid-svg-icons';

const todolist = () => {
    return (
        <div className="contain-allAlrt">

             <div className="show-nav">
                 <div className="nav-first">
                     <p>To do</p>
                     <span>3</span>
                 </div>

                 <div className="nav-second">
                    <span><FontAwesomeIcon icon={faPlus} /></span>
                    <span><FontAwesomeIcon icon={faAngleDown} /></span>
                 </div>
             </div>

              <div className="show-body">

                <Alert title="Mobile Wireframes" content="Lên bộ khung ứng dụng thích ứng cho Mobile, có thể lên cả Desktop sau khi đã hoàn thiện" authors="MindX School" countAttach="1" timevn="Apr 12"/>

                <Alert title="Mobile Wireframes" content="Lên bộ khung ứng dụng thích ứng cho Mobile, có thể lên cả Desktop sau khi đã hoàn thiện" authors="MindX School" countAttach="1" timevn="Apr 12"/>
                <Alert title="Mobile Wireframes" content="Lên bộ khung ứng dụng thích ứng cho Mobile, có thể lên cả Desktop sau khi đã hoàn thiện" authors="MindX School" countAttach="1" timevn="Apr 12"/>
                <Alert title="Mobile Wireframes" content="Lên bộ khung ứng dụng thích ứng cho Mobile, có thể lên cả Desktop sau khi đã hoàn thiện" authors="MindX School" countAttach="1" timevn="Apr 12"/>
              </div>
        </div>
    )
}


export default todolist;


