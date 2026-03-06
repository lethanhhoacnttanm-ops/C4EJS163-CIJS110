import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Searching from '../components/Searching.jsx'
import Todolist from '../components/TodoList.jsx'
import Newitems from '../components/Newitem.jsx'
// import Menubar from '../components/components/Menubar.jsx'
// import List from '../components/components/Listproduct.jsx'
// import ComponentB from '../components/lifting.jsx'

function App() {

  const [searchTerm, setSearchTerm] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)



  // const [brightness, setBrightness] = useState(50);
  

  // const [onCategory, setisOncategory] = useState("All product")

  // const products = [
  //    { id: 1, price: 400, categories: "Phone"},
  //    { id: 2, price: 500, categories: "Tablet"},
  //    { id: 3, price: 600, categories: "TV"}
  // ]



  return (
    <div className='all-cover'>
         <Searching value={searchTerm} onSearchchange={setSearchTerm}  onOpenModal={() => setIsModalOpen(true)}/>
         <Todolist searchTerm={searchTerm}/>

         <Newitems isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>

    // <div>
    //    <Menubar thisCatgory={setisOncategory}/>

    //    <List Allproducts={products} isCategories={onCategory} />
    // </div>  

    // <div style={{ 
    //   padding: '20px', 
    //   backgroundColor: `rgba(255, 255, 0, ${brightness/100})`, // Đổi màu nền dựa trên state
    //   minHeight: '100vh' 
    // }}>
    //   <h1>Component A (Gốc)</h1>
    //   <p>Độ sáng hiện tại: {brightness}%</p>
      
    //   {/* Bắt đầu truyền dữ liệu qua đường ống B -> C -> D -> E */}
    //   <ComponentB data={brightness} handle={setBrightness} />
    // </div>
  )
}

export default App
