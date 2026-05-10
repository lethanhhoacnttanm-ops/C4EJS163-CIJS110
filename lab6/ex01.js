
const api = "https://mindx-mockup-server.vercel.app/api/resources/T%C3%AAn%20m%E1%BB%9Bi?apiKey=69ae4e13caf8c8c1adebf3ba";




async function getResources() {
    try {
        const response = await fetch(api);
        const result = await response.json();
        
        const coreData = result.data.data[0];

        const users = coreData.users;
        const taskStatus = coreData.taskStatus;
        const flags = coreData.flags;
        const tasks = coreData.tasks;

        console.log("--- Danh sách tài nguyên ---");
        console.log("Users:", users);
        console.log("Status:", taskStatus);
        console.log("Flags:", flags);
        console.log("Tasks:", tasks);

        return { users, taskStatus, flags, tasks };
    } catch (error) {
        console.error("Lỗi khi lấy dữ liệu:", error);
    }
}

async function filterTasks(type, flID, stID, assID) {

    const getUrl = await fetch(type);
    const data = await getUrl.json();
    const getTask = data.data.data[0].tasks;
    const result = getTask.filter(task => {
        const matchFlag = flID ? task.flagId === flID : true;
        const matchStatus = stID ? task.statusId === stID : true;
        const matchAssignee = assID ? task.assignedTo === assID : true;

        return matchFlag && matchStatus && matchAssignee;
    });

    console.log(result)
}

async function addItemToResource(resourceName, newItem) {
    try {
        // 1. Lấy dữ liệu hiện tại từ Server
        const response = await fetch(api);
        const result = await response.json();

        // 2. Bóc tách cấu trúc để lấy đúng Object chứa các mảng dữ liệu
        // Cấu trúc gốc: result.data -> { name: "...", data: [ { users: [], tasks: [] } ] }
        const rootData = result.data;
        const mainObject = rootData.data[0]; 

        // 3. Thực hiện push phần tử mới vào mảng tương ứng
        if (mainObject[resourceName] && Array.isArray(mainObject[resourceName])) {
            mainObject[resourceName].push(newItem);
        } else {
            console.error(`Không tìm thấy mảng ${resourceName} để thêm dữ liệu.`);
            return;
        }

        // 4. Gửi yêu cầu PUT để ghi đè lại toàn bộ cấu trúc chuẩn
        // Chúng ta phải gửi kèm cả "name" để tránh lỗi "Missing required field: name"
        const updateResponse = await fetch(api, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: rootData.name, // Giữ nguyên tên của Resource Group
                data: [mainObject]   // Gửi lại mảng data chỉ chứa object đã được cập nhật
            })
        });

        const finalResult = await updateResponse.json();
        
        if (updateResponse.ok) {
            console.log(`--- Thêm vào ${resourceName} thành công ---`);
            console.log("Dữ liệu phản hồi:", finalResult);
        } else {
            console.error("Lỗi từ server:", finalResult.message);
        }

    } catch (error) {
        console.error("Lỗi kết nối hoặc xử lý:", error);
    }
}

async function updateResourceItem(resourceName, idKey, idValue, updatedFields) {
    try {
        const response = await fetch(api);
        const result = await response.json();
        
        const rootData = result.data;
        const mainObject = rootData.data[0];

        // Tìm và cập nhật trong mảng
        mainObject[resourceName] = mainObject[resourceName].map(item => {
            if (item[idKey] === idValue) {
                return { ...item, ...updatedFields }; // Giữ lại dữ liệu cũ, ghi đè trường mới
            }
            return item;
        });

        // Gửi lên server để ghi đè
        await sendDataToServer(rootData.name, mainObject);
        console.log(`Cập nhật ${resourceName} thành công!`);
    } catch (error) {
        console.error("Lỗi cập nhật:", error);
    }
}

async function deleteTask(taskId) {
    try {
        const response = await fetch(api);
        const result = await response.json();
        
        const rootData = result.data;
        const mainObject = rootData.data[0];

        // Lọc bỏ task có ID trùng khớp
        const initialCount = mainObject.tasks.length;
        mainObject.tasks = mainObject.tasks.filter(task => task.taskId !== taskId);

        if (mainObject.tasks.length === initialCount) {
            console.warn("Không tìm thấy taskId để xóa.");
            return;
        }

        // Gửi lên server để ghi đè
        await sendDataToServer(rootData.name, mainObject);
        console.log(`Đã xóa task có ID: ${taskId}`);
    } catch (error) {
        console.error("Lỗi xóa task:", error);
    }
}

getResources()
filterTasks(api, 1)
addItemToResource('users', { userId: 4, name: "Lê Văn Luyện" });
updateResourceItem('users', 'userId', 1, { name: "Nguyễn Văn A (Đã cập nhật)" })
deleteTask(1);

//Sửa tiếp phần 3 - 4 