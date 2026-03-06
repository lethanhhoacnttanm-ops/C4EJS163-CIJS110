import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPlus, faBars } from '@fortawesome/free-solid-svg-icons'
import Info from './infomation'

const Todolist = ({ searchTerm }) => {
    const data = [
        { id: 1, status: "To do", title: "Mobile Wirefames", desc: "Lên bộ khung ứng dụng thích ứng cho Mobile, có thể lên cả Desktop sau khi đã hoàn thiện", authors: "MindX School", flag: "red", attachcount: "3", time: "Apr 12" },
        { id: 2, status: "To do", title: "User Research", desc: "Thực hiện nghiên cứu người dùng để hiểu rõ hơn nhu cầu, thói quen và mong muốn của khách hàng mục tiêu.", authors: "Nguyễn Văn A", flag: "red", attachcount: "1", time: "Apr 12" },
        { id: 3, status: "To do", title: "Client Call", desc: "Cuộc họp trực tuyến với khách hàng để thảo luận về yêu cầu dự án, cập nhật tiến độ.", authors: "Trịnh Hồng M", flag: "red", attachcount: "0", time: "Apr 12" },
        { id: 4, status: "In Progress", title: "Login Flow", desc: "Thiết kế luồng đăng nhập hệ thống", authors: "MindX School", flag: "orange", attachcount: "0", time: "Apr 3" },
        { id: 5, status: "In Progress", title: "Forgot Password Screens", desc: "Màn hình khôi phục mật khẩu", authors: "Lạc Khôi B", flag: "red", attachcount: "0", time: "Apr 6" },
        { id: 6, status: "In Review", title: "Landing Page", desc: "Thiết kế trang đích cho chiến dịch marketing", authors: "MindX School", flag: "green", attachcount: "2", time: "Mar 8" },
        { id: 7, status: "In Review", title: "Annual Presentation", desc: "Chuẩn bị bài thuyết trình hàng năm, tập trung vào báo cáo hiệu suất và mục tiêu.", authors: "MindX School", flag: "red", attachcount: "0", time: "Mar 15" },
        { id: 8, status: "In Review", title: "Icons", desc: "Hệ thống icon cho ứng dụng", authors: "Nguyễn Văn A", flag: "orange", attachcount: "0", time: "Apr 10" },
        { id: 9, status: "In Review", title: "Onboarding Screens", desc: "Thiết kế các màn hình hướng dẫn ban đầu cho người dùng mới.", authors: "Bá Thương M", flag: "red", attachcount: "1", time: "Mar 17" },
        { id: 10, status: "Done", title: "Product Mockups", desc: "Bản phối cảnh sản phẩm thực tế", authors: "MindX School", flag: "blue", attachcount: "0", time: "Mar 2" },
        { id: 11, status: "Done", title: "Workshop Ideas", desc: "Ý tưởng cho buổi workshop sắp tới", authors: "MindX School", flag: "orange", attachcount: "0", time: "Apr 12" },
        { id: 12, status: "Done", title: "Navigation", desc: "Hệ thống điều hướng toàn cục", authors: "Nguyễn Văn A", flag: "red", attachcount: "0", time: "Mar 15" },
    ];

    const filteredData = data.filter(item => 
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        (item.desc && item.desc.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    const renderColumn = (statusLabel, cssClass) => {
        const columnItems = filteredData.filter(item => item.status === statusLabel);

        return (
            <div className={cssClass} id={statusLabel}>
                <div className='header-info'>
                    <div className='div-1'>
                        <p>{statusLabel}</p>
                        <span>{columnItems.length}</span>
                    </div>
                    <div className='div-2'>
                        <span><FontAwesomeIcon icon={faPlus} /></span>
                        <span><FontAwesomeIcon icon={faBars} /></span>
                    </div>
                </div>

                <div className='body'>
                    {columnItems.map(item => (
                        <Info 
                            key={item.id} 
                            title={item.title} 
                            content={item.desc} 
                            authors={item.authors} 
                            flag={item.flag} 
                            attachcount={item.attachcount} 
                            time={item.time} 
                        />
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className='div-todolist'>
            {renderColumn("To do", "todo")}
            {renderColumn("In Progress", "inprogress")}
            {renderColumn("In Review", "inreview")}
            {renderColumn("Done", "done")}
        </div>
    );
}

export default Todolist;