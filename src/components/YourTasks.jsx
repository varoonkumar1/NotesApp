import React from 'react'
import Tasks from './Tasks'

const YourTasks = () => {
  return (
    <div>
      <div className='flex flex-col justify-center'>
        <h2 className='text-2xl font-bold mt-10 self-center'>Your Notes</h2>
        <Tasks></Tasks>
      </div>
    </div>
  )
}

export default YourTasks
