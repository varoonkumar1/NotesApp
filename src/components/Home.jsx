import React, { useEffect, useState } from 'react'
import Tasks from './Tasks'
import { v4 as uuidv4 } from 'uuid';

const Home = () => {
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState("");
    const [finished, setFinished] = useState([]);
    const [showFinished, setShowFinished] = useState(false);

    useEffect(() => {
        const storedTasks = JSON.parse(localStorage.getItem('tasks'));
        if (storedTasks) {
            setTasks(storedTasks);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    function handleTask(e){
        e.preventDefault();

        if (!input.trim()) return;
        setTasks([...tasks, { id: uuidv4(), text: input, completed: false }]);
        setInput("");
    }

    function handleChange(e){
        setInput(e.target.value);
    }

    function toggleInput() {
        setFinished(
            tasks.filter((task) => {
                if (task.completed === true) {
                    return task;
                }
            })
        );
        setShowFinished(!showFinished);
    }

    console.log(finished)

    return (
        <>
            <div className='flex flex-col justify-center items-center font-bold w-full'>
                <h1 className='text-3xl font-bold text-center mt-10'>Welcome to NotesApp!</h1>

                <div className='flex w-3/4 justify-center relative mt-5'>
                    <input className='w-full p-3 bg-gray-200 border border-gray-300 rounded-4xl focus:outline-none' type="text" placeholder="Add note..." value={input} onChange={handleChange} />
                    <button className='bg-[#ff5c5c] text-white py-3 px-5 rounded-4xl hover:bg-red-400 focus:outline-none absolute right-0' onClick={handleTask}>Add note</button>  
                </div>

                <div className='w-3/4 flex flex-col'>
                    <div className='inputButton flex justify-between items-center m-4 px-4'>
                        <h2 className='text-2xl font-bold'>Your Notes</h2>
                        <div className='flex items-center '>
                            <input type="checkbox" className='peer opacity-0 absolute z-10 cursor-pointer size-5' onChange={toggleInput} />
                            <label htmlFor="" className='round-checkbox size-6 rounded-full flex items-center justify-center mr-4 cursor-pointer'>
                            <span className='size-6 rounded-full relative border-2 border-gray-500 '></span>
                            </label>
                            Finished
                        </div>
                    </div>
                    {tasks.length > 0 && <Tasks tasks={[tasks,setTasks,finished,setFinished,showFinished,setShowFinished]} />}
                </div>

            </div>
        </>
    )
}

export default Home
