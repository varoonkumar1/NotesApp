import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <>
            <nav>
                <ul className='flex bg-[#ff5c5c] p-4 text-white justify-around items-center font-bold'>
                    <li>NOTESAPP - Your Notes Companion</li>
                    <div className='flex gap-4'>
                        <Link to="/">Home</Link>
                        <Link to="/tasks">Your Tasks</Link>
                    </div>
                </ul>
            </nav>
        </>
    )
}

export default Navbar
