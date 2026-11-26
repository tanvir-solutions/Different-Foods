import { Suspense} from 'react'
import './App.css'
import Foods from './foods'

//https://www.themealdb.com/api/json/v1/1/search.php?f=a

const fatchFood = fetch('https://www.themealdb.com/api/json/v1/1/search.php?f=a')
.then(res =>res.json());

function App() {
  const foodsData = fatchFood;
  return (
    <>
      <Suspense fallback={<p>Loading foods...</p>}>
        <div>
          <Foods foodsData={foodsData} ></Foods>
        </div>
      </Suspense>
    </>
  )
}

export default App
