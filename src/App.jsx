
import { Suspense } from 'react'
import './App.css'
import Countries from './components/Countries/Countries'



function App() {
const countriespromise = async()=>{
  const countrydata = await fetch('https://openapi.programming-hero.com/api/all')
  return countrydata.json()


  
}
const coutriesdata = countriespromise()

  return (
    <>
    <h1>Welcome to the World of REACT</h1>
 <Suspense fallback ={<p>nadir vai loading....</p>} >
 <Countries coutriesdata={coutriesdata} />
 </Suspense>

    </>
  )
}

export default App
