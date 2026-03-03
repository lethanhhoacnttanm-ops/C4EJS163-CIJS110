import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
// import Searching from '../components/Searching.jsx'
// import Todolist from '../components/TodoList.jsx'
import Menubar from '../components/components/Menubar.jsx'
import List from '../components/components/Listproduct.jsx'

function App() {

  const [onCategory, setisOncategory] = useState("All product")

  const products = [
     { id: 1, price: 400, categories: "Phone"},
     { id: 2, price: 500, categories: "Tablet"},
     { id: 3, price: 600, categories: "TV"}
  ]



  return (
    // <div className='all-cover'>
    //      <Searching />
    //      <Todolist />
    // </div>

    <div>
       <Menubar thisCatgory={setisOncategory}/>

       <List Allproducts={products} isCategories={onCategory} />
    </div>  
  )
}

export default App
