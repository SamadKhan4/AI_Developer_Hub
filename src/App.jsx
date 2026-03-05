import React from 'react'

const App = () => {
  return (
    <div content='center' className='h-screen flex flex-col items-center justify-center bg-gradient-to-r from-purple-400 to-pink-500'>
      <h1>Welcome to React!</h1>
      <button
  onClick={() => alert('Button clicked!')}
  className="px-6 py-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-medium rounded-xl shadow-lg hover:scale-105 transform transition duration-300"
>
  Click Me
</button>
    </div>
  )
}

export default App
