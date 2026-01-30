//bai1
// Cho mảng số, hãy xóa các số trùng nhau

const array = [1, 3, 3, 5, 1, 7]

const newarray = [...new Set(array)]

console.log(newarray)

//bai2 
//Cho mảng chữ, hãy đếm số lần xuất hiện của mỗi chữ

const arrayStr = ["a", "b", "a", "c", "b"]

const objStr = {}

for( let i of arrayStr){

    if(objStr[i]){
        objStr[i] += 1
    }
    else{
        objStr[i] = 1
    }
}
console.log(objStr)


//bai 3 Cho mảng học sinh, hãy tính điểm trung bình

const listStudent = [
  { name: "An", score: 6 },
  { name: "Bình", score: 8 },
  { name: "Chi", score: 10 }
]

const average = listStudent.reduce((k, a) => k + a.score,0)



console.log(average/3)

//bai 4
//Cho mảng số, hãy kiểm tra xem có số nào > 10 không

const arrayNums = [3, 7, 9, 12];

const newarrayNums = arrayNums.some(k => k > 10 )

console.log(newarrayNums)

//bai 5
//Cho mảng số, hãy chuyển mảng thành object
//  (key là index, value là giá trị)

//C1:

const arr1 = [10, 20, 30]

const obj1 = {...arr1}

console.log(obj1)

//C2: 

const obj2 = Object.assign({}, arr1)

console.log(obj2)


//BÀI TẬP JS THỰC CHIẾN 

//THỰC CHIẾN 1 – QUẢN LÝ DANH SÁCH HỌC VIÊN

//BAI 1  LOCH HỌC VIÊN ĐẠT 

// Hệ thống cần danh sách học viên đủ điều kiện qua môn (≥ 5)

const listST = [
  { name: "An", score: 4 },
  { name: "Bình", score: 6 },
  { name: "Chi", score: 8 }
];

const result = listST.filter(k => k.score >=5)

console.log(result)

//Bài 2: Lấy tên học viên giỏi
//Giáo viên muốn in tên học viên điểm ≥ 8
 const result2 = listST.filter( k => k.score>=8).map(k => k.name)
console.log(result2)











