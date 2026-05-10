import React, { useState, useEffect, useContext } from 'react';
import Navbar from '../components/Navbar';
import {users, taskStatus, flags, tasks } from '../components/data';
import Todolist from '../components/Todolist';
import './App.css';



const App = () => {
   
  return(

    <>
      <Navbar />
      <Todolist taskStatus={taskStatus} flags={flags} tasks={tasks} users={users}  />
    </>
    
  )
};

export default App;