import React, { useState } from 'react'
import { addTimer, sendText } from '../redux/counter/countSlice'
import { useDispatch, useSelector } from 'react-redux'
import { IoMdAdd } from "react-icons/io";

function Home() {
  const { timer } = useSelector((state) => state.count)
  const dispatch = useDispatch()
  const [title, setTitle] = useState("")

  function check(e) {
    if (e.keyCode == 13) {
      dispatch(sendText(title))
    }
  }

  return (
    <div>
      Home
      {timer} <br />
      {title} <br />
      <button onClick={() => dispatch(addTimer())}>add <IoMdAdd /></button> <br />
      <input
        onKeyDown={check}
        value={title}
        type="text"
        onChange={(e) => setTitle(e.target.value)} />
      <button onClick={() => dispatch(sendText(title))}>Send</button>
    </div>
  )
}

export default Home
