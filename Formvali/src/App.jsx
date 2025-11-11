import React from 'react'
import Header from './components/Header'
import { Button } from './components/ui/button'
import Formhandle from './components/Formhandle'
const App = () => {
  return (
   <>
  <Header/>
  <div className='flex justify-center gap-3'>
    <Button variant={'outlune'}>Registration</Button>
    <Button variant={'secondary'}>Downloud Id</Button>
    <Button variant={'ghost'}>Results</Button>
      </div>
      <Formhandle/>
    </>
  )
}
export default App