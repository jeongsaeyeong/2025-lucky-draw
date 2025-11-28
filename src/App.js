import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Main from './components/Main'
import Result from './components/Result'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Main />} />
      <Route path='/result/:people' element={<Result />} />
    </Routes>
  )
}

export default App