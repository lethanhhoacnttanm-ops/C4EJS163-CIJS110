// Bài 1: Lời chào đơn giản Tạo một thẻ <p> có nội dung "Chào mừng bạn đến với QT Property" và gắn nó vào cuối thẻ <body>.

const p = document.createElement("p");
p.textContent = "Chào mừng bạn đến với QT Property";
document.body.appendChild(p);

//Bài 2: Danh mục dự án Cho một thẻ <ul id="list-du-an"></ul>. Hãy tạo một thẻ <li> có nội dung là "Căn hộ Happy One Mori" và chèn nó vào trong thẻ <ul>.

const ul = document.createElement("ul");

ul.id = "list-du-an";

document.body.appendChild(ul);

const li = document.createElement("li");

li.textContent= "Căn hộ Happy One Mori";

ul.appendChild(li);

//Bài 3: Chèn ảnh dự án Tạo một thẻ <img>. Sử dụng .setAttribute() để gán link ảnh bất kỳ và hiển thị nó lên màn hình.

const img = document.createElement("img");

img.setAttribute('src', 'https://tse2.mm.bing.net/th/id/OIP.pUCLOhrVZfmo6X3OrJWASgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3');

document.body.appendChild(img);

//Bài 4: Nút nhấn tạo thẻ mới Tạo một nút bấm "Thêm Tab". Mỗi khi nhấn nút, hãy tạo ra một thẻ <span>Tab mới</span> và dùng .after() để chèn nó ngay sau cái nút đó.

const btn = document.createElement("button");

btn.textContent = "Thêm Tab";

document.body.appendChild(btn);

btn.addEventListener('click', function() {
      
     const show = document.createElement("span");

     show.textContent = "Tab mới";

     btn.after(show);

});

//Bài 5: Danh sách từ Mảng (Array to DOM) Cho mảng const cities = ["Bình Dương", "TP.HCM", "Đồng Nai"]. Dùng forEach để tạo ra 3 thẻ <li> tương ứng và gắn vào một thẻ <ul> có sẵn.

const city = ["Bình Dương", "TP.HCM", "Đồng Nai"];


const dadUl = document.createElement("ul");

document.body.appendChild(dadUl);



const new1 = city.forEach((a) => {

   
    const listNode = document.createElement("li");

    listNode.textContent = a;



    dadUl.appendChild(listNode);
})




dadUl.appendChild(listNode);

//Bài 6: Thêm class cho thẻ mới Tạo một thẻ <div>. Thêm nội dung "Dự án sắp mở bán" và dùng .classList.add("highlight") để gắn class cho nó trước khi hiện lên màn hình.



