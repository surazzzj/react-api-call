import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Card from './component/Card';

const App = () => {

  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(1);

  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)
    setUserData(response.data);
  }

  useEffect(() => {
    getData()
  }, [index])

  console.log(userData);

  let printUserData = <h3 className='text-gray-300 text-sm absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'>Loading...</h3>

  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => (
      <div key={idx}>
        <Card elem={elem} />
      </div>
    ))
  }

  return (
    <div className='h-screen w-full text-white flex flex-col gap-40 bg-slate-900 p-10'>
      <div className='flex h-[80%] gap-12 flex-wrap'>
        {printUserData}
      </div>

      <div className='flex justify-center items-center gap-6 p-4'>
        <button
          style={{ opacity: index == 1 ? 0.6 : 1 }}
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1)
              setUserData([])
            }
          }}
          className='px-8 cursor-pointer py-3 font-medium text-xl bg-amber-400'>Prev</button>
        <h2>Page {index}</h2>
        <button onClick={() => {

          setUserData([])
          setIndex(index + 1)

        }}
          className='px-8 cursor-pointer py-3 font-medium text-xl bg-amber-400'>Next</button>
      </div>
    </div>
  )
}

export default App