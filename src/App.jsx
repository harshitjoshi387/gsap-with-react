import React ,{useRef}from 'react'

const App = () => {
  const boxRef= useRef(null)
  return (
    <div>
      <div className="box"></div>
    </div>
  )
}

export default App