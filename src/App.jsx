import { useState } from 'react'

function App() {
  const [color, setColor] = useState("white")

  return (
    <>
      <div className='w-full h-screen duration-200' style={{backgroundColor: color}}>

        <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0">
          <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-4 rounded-3xl">
            {/* <button className="outline-non px-4 py-2 rounded-full text-white shadow-lg" style={{backgroundColor: "red"}}>Red</button> */}

            <button 
            onClick={() => setColor("violet")} 
            className="px-4 py-2 rounded-full text-white shadow-lg  bg-violet-600  hover:bg-violet-700 duration-200">Violet</button>
            <button 
            onClick={() => setColor("indigo")} 
            className="px-4 py-2 rounded-full text-white shadow-lg  bg-indigo-600  hover:bg-indigo-700 duration-200">Indigo</button>
            <button 
            onClick={() => setColor("blue")} 
            className="px-4 py-2 rounded-full text-white shadow-lg  bg-blue-600  hover:bg-blue-700 duration-200">Blue</button>
            <button 
            onClick={() => setColor("green")} 
            className="px-4 py-2 rounded-full text-white shadow-lg  bg-green-600  hover:bg-green-700 duration-200">Green</button>
            <button 
            onClick={() => setColor("yellow")} 
            className="px-4 py-2 rounded-full text-white shadow-lg  bg-yellow-600  hover:bg-yellow-700 duration-200">Yellow</button>
            <button 
            onClick={() => setColor("orange")} 
            className="px-4 py-2 rounded-full text-white shadow-lg  bg-orange-600  hover:bg-orange-700 duration-200">Orange</button>
            <button 
            onClick={() => setColor("red")} 
            className="px-4 py-2 rounded-full text-white shadow-lg  bg-red-600  hover:bg-red-700 duration-200">Red</button>          
          </div>
        </div>
      </div>
    </>
  )
}

export default App
