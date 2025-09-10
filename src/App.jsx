import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'
import axios from 'axios'
import style from "./components/card.module.css"

function App() {
  const [count, setCount] = useState(0)
  const [content, setContent] = useState([])

  const fetchAPICall = async () => {
    try {
      const result = await axios.get("https://jsonplaceholder.typicode.com/users")
      if (result.status === 200) {
        const data = await result?.data
        setCount(data.length)
        setContent(data)
        console.log(data)
      } else {
        console.log("Error fetching data")
      }
    } catch (error) {
      throw new Error(error.message)
    }
  }

  useEffect(() => {
    fetchAPICall()
  }, [])
  

  return (
    <>
      <div>
        <h1>Number of users: {count}</h1>

        <div className={style.cardView}>
            {content?.length > 0 && content?.map((data) =>( 
              <div key={data?.id}>
                <Card
                  name={data?.name}
                  email={data?.email}
                  phone={data?.phone}
                  address={data?.address?.city}
                />
              </div>))}
        </div>
        
      </div>
    </>
  )
}

export default App
