import React, {useState} from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faPlus} from '@fortawesome/free-solid-svg-icons'
import {faBars} from '@fortawesome/free-solid-svg-icons'
import Info from './infomation'

const Todolist = () => {
    return (
        <div className='div-todolist'>
             <div className='todo' id="1">
                <div className='header-info'>
                    <div className='div-1'>
                        <p>To do</p>
                        <span>3</span>  
                    </div>

                    <div className='div-2'>
                        <span><FontAwesomeIcon icon={faPlus} /></span>
                        <span><FontAwesomeIcon icon={faBars} /></span>
                    </div>

                </div>

                <div className='body'>
                    <Info title="Mobile Wirefames" content="Lên bộ khung ứng dụng thích ứng cho Mobile, có thể lên cả Desktop sau khi đã hoàn thiện" authors="MindX School" flag="red"attachcount="3" time="Apr 12" />
                    <Info title="Mobile Wirefames" content="Thực hiện nghiên cứu người dùng để hiểu rõ hơn nhu cầu, thói quen và mong muốn của khách hàng mục tiêu. Từ đó, đưa ra các giải pháp phù hợp nhằm nâng cao trải nghiệm người dùng" authors="Nguyễn Văn A" flag="red" attachcount="1" time="Apr 12" />
                    <Info title="Client Call" content="Cuộc họp trực tuyến với khách hàng để thảo luận về yêu cầu dự án, cập nhật tiến độ và giải quyết các vấn đề phát sinh. Cần chuẩn bị tài kiệu và câu hỏi trước cuộc họp" authors="Trịnh Hồng M" flag="red" attachcount="" time="Apr 12" />
                </div>
                   
             </div>

             <div className='inprogress' id='2'>
                <div className='header-info'>
                    <div className='div-1'>
                        <p>In Progress</p>
                        <span>2</span>

                    </div>

                    <div className='div-2'>
                        <span><FontAwesomeIcon icon={faPlus} /></span>
                        <span><FontAwesomeIcon icon={faBars} /></span>
                                        
                    </div>

                </div>

                <div className='body'>

                    <Info title="Login Flow" content="" authors="MindX School" attachcount="" flag="orange" time="Apr 3" />
                    <Info title="Forgot Password Screen" content="" authors="Lạc Khôi B" attachcount="" flag="red" time="Apr 6" />
                </div>
             </div>

             <div className='inreview' id='3'>
                <div className='header-info'>
                    <div className='div-1'>
                        <p>In Review</p>
                        <span>4</span>

                    </div>

                    <div className='div-2'>
                        <span><FontAwesomeIcon icon={faPlus} /></span>
                        <span><FontAwesomeIcon icon={faBars} /></span>
                        
                    </div>

                </div>

                <div className='body'>
                    <Info title="Landing Page" content="" authors="MindX School" attachcount="2" flag="green" time="Mar 8" />
                    <Info title="Annual Presentation" content="Chuẩn bị bài thuyết trình hàng năm, tập trung vào báo cáo hiệu suất, mục tiêu đã đạt được và kế hoạch chiến lược cho năm tới. Bao gồm các biểu đồ và số liệu" authors="MindX School" attachcount="" flag="red" time="Mar 15" />
                    <Info title="Icons" content="" authors="Nguyễn Văn A" attachcount="" flag="orange" time="Apr 10" />
                    <Info title="Onboarding Screens" content="Thiết kế các màn hình hướng dẫn ban đầu cho ứng dụng, giúp người dùng dễ dàng làm quen và bắt đầu sử dụng sản phẩm một cách nhanh chóng và hiệu quả" authors="Bá Thương M" attachcount="1" flag="red" time="Mar 17" />
                </div>

             </div>

             <div className='done' id='4'>
                <div className='header-info'>
                    <div className='div-1'>
                        <p>Done</p>
                        <span>3</span>

                    </div>

                    <div className='div-2'>
                        <span><FontAwesomeIcon icon={faPlus} /></span>
                        <span><FontAwesomeIcon icon={faBars} /></span>
                        
                    </div>

                </div>

                <div className='body'>
                    <Info title="Product Mockups" content="" authors="MindX School" attachcount="" flag="screen" time="Mar 2" />
                    <Info title="Workshop Ideas" content="" authors="MindX School" attachcount="" flag="orange" time="Apr 12" />
                    <Info title="Navigation" content="" authors="Nguyễn Văn A" attachcount="" flag="red" time="Mar 15" />
                </div>

             </div>
        </div>
    )
}

export default Todolist;