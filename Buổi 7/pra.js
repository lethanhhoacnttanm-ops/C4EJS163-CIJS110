//Bài 1 

// let input = parseInt(window.prompt("Hãy nhập số tuổi của bạn nhé!!"))

// if(input > 18 ){
//     console.log("Chào mừng bạn đến với Neflix & chill❤️🎉 ");
// }else if(input < 18 && input > 1){
//     console.log("Bạn không đủ tuổi để xem phim này nhé 🥲")
// }
// else {
//     console.log("Hình như dữ liệu bạn nhập không hợp lệ nhé 😤 ")
// }

//Bài 2
// Kiểm tra số đó chẵn hay lẻ bằng toán tử 3 ngôi 

// let number = parseInt(window.prompt("Nhập con số của bạn vào đây nhé "))

// let result = ( number > 0) ? " chẵn nha ✨" : " lẻ nhé 😤"

// //alert(result);

// console.log(`Số ${number} là số${result}`);


//Bài 3

// let nhapdiem = parseInt(window.prompt("Bạn hãy nhập số điểm mình vào đây nhé !!!"))
// let xeploai = ""

// switch(true){
//     case (nhapdiem >=9) :
//         xeploai = "Xuất sắc"
//         break;
//     case (nhapdiem < 9 && nhapdiem >=8) :
//         xeploai = "Giỏi"
//         break;
//     case (nhapdiem < 8 && nhapdiem >= 6.5):
//         xeploai = "Khá"
//         break;
//     case (nhapdiem < 6.5 && nhapdiem >=5):
//         xeploai = "Trung bình"
//         break;
//     case (nhapdiem < 5) :
//         xeploai = "Yếu"
//         break;  
// }

// console.log(` Với số điểm là ${nhapdiem} thì bạn được xếp loại học sinh ${xeploai}`);


//Bài 4

// Nhập chữ xác định thời tiết nhé 

// let letter = window.prompt("Nhập chữ cái vào đây để xem thời tiết hôm nay như nào nhé (S) - (R) - (C) - (W) !!! ")
// let todayis = ""

// switch(true){
//     case (letter === "S") : 
//         todayis = "Hôm nay trời nắng gắt nhé !!!"
//         break;
//     case (letter === "R") : 
//             todayis = "Hôm nay trời mưa nhiều nhé !!!"
//             break;
//     case (letter === "C") : 
//             todayis = "Hôm nay trời nhiều mây nhé !!!"
//             break;
//     case (letter === "W") : 
//             todayis = "Hôm nay trời gió giật mạnh nhé !!!"
//             break;
//     default:
//         console.log("Không xác định được thời tiết nhé 😤 ")
//         break;
// }

// console.log(todayis)

//Bài 5

// Dùng vòng lăp jin ra số lùi 

// let n = parseInt(window.prompt("Nhập số của bạn nhoe"));
// let newdayso = ""

// for(let i = n ; i > 0 ; i--){
//     newdayso =  newdayso + " " + i;
// }

// console.log(`Dãy số cuối cùng là ${newdayso}`);


// bài 6 
// Tính tổng các số lẻ 

// let N = parseInt(window.prompt("Nhập con số bạn mong muốn nhé "))

// let i = 1;

// let kq = 0;

// while( i <= N ){

//     if( i % 2 !== 0){
//          kq += i;
//     }
      
//     i++

// }

// console.log(`Tổng số lẻ là ${kq}`);

//Bài 7

// Vòng lặp vô tận 

// do{

//     nhap = window.prompt("Nhập bất cứ thứ gì : ")

//     if( nhap === "exit"){
//         break;
//     }

// }while(true)

// alert("Oh you found my secret word !!! ")

// Bài 8 

// In ra các số xui xẻo 

// let daysomoi = ""

// for(let i = 1; i <= 20; i++){
//     if(i === 4 || i === 13){
//          continue;
//     }

//      daysomoi += " "+i;

     

// }

// console.log((`Dãy số khi bỏ các số xui xẻo : ${daysomoi}`))


// bài 9
// Nhập 3 số và tìm ra số lớn nhất 

// let nhapso1 = parseInt(window.prompt("Số thứ nhất : "))
// let nhapso2 = parseInt(window.prompt("Số thứ hai : "))
// let nhapso3 = parseInt(window.prompt("Số thứ ba : "))

// if(nhapso1 > nhapso2 && nhapso1 > nhapso3){
//     console.log(` Số ${nhapso1} là số lớn nhất trong ba số`)
// }
// else if(nhapso2 > nhapso1 && nhapso2 > nhapso3){
//     console.log(` Số ${nhapso2} là số lớn nhất trong ba số`)    
// }
// else if(nhapso3 > nhapso1 && nhapso3 > nhapso2){
//     console.log(` Số ${nhapso3} là số lớn nhất trong ba số`)    
 
// }


// bài 10

//  let laptop = {
//     name : "ASUS",
//     price : 3,
//     quantity : 5
// }

// let sum = 0;

// let count = parseInt(window.prompt("Số lượng máy cần mua : "))

// if(count > laptop["quantity"]){
//     console.log("Oh no shop không đủ hàng ạ !!! 🥲")
// }
// else if(count <= laptop["quantity"]){
//     sum = laptop["price"] * count;

    

//     dieukien = (sum > 10) ? `Giảm giá 5% còn lại ${sum - sum*0.05} triệu đồng `  : "Không giảm giá"

//     console.log(`Tổng số tiền của ${count} cái laptop của bạn là ${sum} triệu đồng ạ. Chúng tôi sẽ ${dieukien} cho đơn hàng của bạn. `)
// }


// bài số 11

// Kiểm tra số nguyên tố 

let sobatky = parseInt(window.prompt("Nhập vào một số bất kì "))
// số chia hết cho 1 và là chính nó 


for(let i = 2; i < sobatky - 1; i++ ){
    if(sobatky % i == 0){
        console.log("Oi không đây không phải số nguyên tố ")
    }
  

    
}

console.log(`${sobatky} là số nguyên tố `)




