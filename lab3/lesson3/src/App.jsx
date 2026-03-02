import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Searching from '../components/Searching.jsx'
import Todolist from '../components/TodoList.jsx'

function App() {

  return (
    <div className='all-cover'>
         <Searching />
         <Todolist />
    </div>
  )
}

export default App
