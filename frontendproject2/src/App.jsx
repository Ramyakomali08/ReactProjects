import { useState } from 'react'
import{Link} from 'react-router-dom';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Welcome to frontend class in KLU</h1>
      <h2>i am trying to create page2</h2>
      <h3>Todays date 23-07-2025</h3>
      <h4> KEERTHI</h4>
      <Link to="/Page1">Go to Page1</Link>
      <br></br><br/>
      <Link to="/Page2">Go to Page2</Link>
        <br></br><br/>
      <Link to="/Page3">Go to Page3</Link>
        <br></br><br/>
      <Link to="/Page4">Go to Page4</Link>
       <br></br><br/>
      <Link to="/Page5">Go to Page5</Link>
       <br></br><br/>
      <Link to="/Page6">Go to Page6</Link>
       


      

    </>
  )
}

export default App
