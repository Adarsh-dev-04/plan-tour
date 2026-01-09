import { useState } from 'react'
import React from 'react'
import Tour from './components/Tour'
import data from './data'
import './App.css'

const App=()=> {
  const [tours, setTours] = useState(data)

  const removeTour = (id) => {
    const newTours = tours.filter((tour) => tour.id !== id);
    setTours(newTours);
  }
  
  if(tours.length === 0){
    return (
      <div className='title flex flex-col justify-center items-center h-screen'>
        <h2 className='text-2xl font-bold'>No Tours Left</h2>
        <button className='btn bg-blue-500 text-white font-bold py-2 px-4 rounded' onClick={()=>setTours(data)}>Refresh</button>
      </div>
    )
  }
  return (
    <div>
      <Tour tours={tours} removeTour={removeTour}></Tour>
    </div>
  )
};

export default App;
