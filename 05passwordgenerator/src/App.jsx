import { use, useState, useCallback, useEffect } from 'react'

import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [symbolAllowed, setSymbolAllowed] = useState(false);

  const [charAllowed, setCharAllowed]  = useState(false);
  const [password, setPassword] = useState('');

  const generatePassword = useCallback(()=>{
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVXYZabcdefghijklmnoprstuvwxyz";

    if(numberAllowed) str += "0123456789";

    if(charAllowed) str += "!@#$%^&*()_+";

    for(let i=0; i<length; i++){
      const char = Math.floor(Math.random() * str.length + 1)
      pass += str.charAt(char);

    }

    setPassword(pass);

  }, [length, numberAllowed, charAllowed])  //tjis is a dependency array 


  useEffect(() =>{
    generatePassword();

  }, [length, numberAllowed, charAllowed]);

  const copyPasswordToClipboard = () =>{
    window.navigator.clipboard.writeText(password);
  }





  return (
    <div className= 'w-full h-screen bg-gray-600 flex items-center justify-center m-0'>
    <div className='my-5 w-full max-w-md mx-auto shadow-md rounded-lg px-12 py-20  bg-gray-800 text-orange-500'>

      <h1 className='text-white text-center py-2 text-3xl'>Password Generator</h1>

      <div className='flex shadow-sm rounded-lg overflow-hidden'>

        <input 
        type="text"
        value={password}
        className='outline-none w-full py-1 px-3 '
        placeholder='Password'
        readOnly
         />

         <button 
         className='bg-blue-600 text-white px-3 py-1 hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-md font-medium leading-5 rounded-base text-sm  focus:outline-none'

         onClick={copyPasswordToClipboard}
         >copy</button>

      </div>


      <div className='flex justify-center'>
        <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-2 p-2'>

          <input 
          type="range" 
          min={6}
          max={100}
          value={length}
          className='cursor-pointer'
          onChange={(e) => setLength(e.target.value)}
          name="" 
          id="" />
          <label htmlFor='lenght'> Length : {length}</label>

        </div>
      </div>


      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-2 p-2'>

          <input 
          type="checkbox" 
          defaultChecked={numberAllowed}
          onChange={()=> {
            setNumberAllowed((prev)=>{!prev});
          }}
          name="" 
          id="" />

          <label htmlFor="number">Numbers</label>

          
        </div>
      </div>




      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-2 p-2'>

          <input 
          type="checkbox" 
          defaultChecked={charAllowed}
          onChange={(prev)=> !prev}
          name="" 
          id="" />

          <label htmlFor="number">characters</label>

          
        </div>
      </div>
      </div>

    </div>
    </div>
  ) 
}

export default App
