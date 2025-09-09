import React, {useEffect} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getQuotes } from '../redux/quotes/quotesSlice'

function Servise() {
    const {list, loading, error} = useSelector((state) => state.active)
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(getQuotes())
    },[])

    console.log(list);
    
  return (
    <div>
      Servise
      {
        list.map((item) => (
            <div key={item.id}>
                <p>{item.quote}</p>
                <p>{item.author}</p>
            </div>
        ))
      }
    </div>
  )
}

export default Servise
