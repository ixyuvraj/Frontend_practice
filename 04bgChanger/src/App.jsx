import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color, setColor] = useState('olive');

  return (
    <>
    <div className='w-full h-screen ' style={{backgroundColor:color}}>
      <div className='flex flex-wrap justify-center'>
        <div className='fixed bottom-10 p-4 bg-white shadow-lg flex justify-center gap-6 rounded-xl'>
        <button
        onClick={()=> setColor('red')}
        className='px-6 py-3 text-black rounded-lg shadow-sm border border-gray-700 bg-red-500'
      
        >red</button>

        <button
        onClick={()=> setColor('green')}
        className='px-6 py-3 text-black rounded-lg shadow-sm border border-gray-700 bg-green-500'
        >green</button>

        <button
        onClick={()=> setColor('blue')}
        className='px-6 py-3 text-black rounded-lg shadow-sm border border-gray-700 bg-blue-500'
        >blue</button>

        <button
        onClick={()=> setColor('pink')}
        className='px-6 py-3 text-black rounded-lg shadow-sm border border-gray-700 bg-pink-500'
        >pink</button>

        <button
        onClick={()=> setColor('violet')}
        className='px-6 py-3 text-black rounded-lg shadow-sm border border-gray-700 bg-violet-500'
        >violet</button>


      </div>
      </div>
    </div>
     
    </>
  )
}

export default App
