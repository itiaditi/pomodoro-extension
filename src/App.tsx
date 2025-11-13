import { useState } from 'react'

import './App.css'
import Calculator from './popup/Popup'
import Popup from './popup/Popup'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Popup/>
    </>
  )
}

export default App
