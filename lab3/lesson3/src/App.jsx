import React, { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card  from '../components/Card'
import Searching from '../components/Searching'
import TodoList from '../components/TodoList'

function App() {

  return (
    <>
      <Card name="Nguyen Van Tai" learningClass="Code Intensive" slogan="Tro thanh master coding la uoc mo cua toi"/>
      <Card name="Nguyen Van Minh" learningClass="Fullstack" />
      

      <Searching />

      <TodoList />
      
    </>
  )
}

export default App
