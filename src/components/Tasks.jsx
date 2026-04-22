import React, { useEffect, useState } from 'react'

const Tasks = ({ tasks = [] }) => {
    const [taskList, setTaskList,finished,setFinished,showFinished,setShowFinished] = tasks;

    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(taskList));
    }, [taskList]);

    function handleDelete(id) {
        setTaskList((tasklist) => tasklist.filter((task) => task.id !== id));
    }

    function toggleInput(id) {
        setTaskList(
            taskList.map((task) => {
                if (task.id === id) {
                    return { ...task, completed: !task.completed };
                }
                return task;
            })
        );
    }

    return (
        <>
            {(showFinished ? finished : taskList).map((task) => {
                return (
                    <div key={task.id} className='task flex items-center justify-between bg-amber-200 border border-gray-300 rounded-lg p-4 my-4 mx-8'>

                        <div className='inputButton flex items-center '>
                            <input type="checkbox" checked={task.completed} className='peer opacity-0 absolute z-10 cursor-pointer size-5' onChange={() => toggleInput(task.id)} />
                            <label htmlFor="" className='round-checkbox size-6 rounded-full flex items-center justify-center mr-4 cursor-pointer'>
                                <span className='size-6 rounded-full relative border-2 border-gray-500 '></span>
                            </label>
                            <p className='peer-checked:line-through'>{task.text} - {task.completed ? "Completed" : "Pending"}</p>
                        </div>
                        <button type="button" aria-label="Delete task" className="delete-btn cursor-pointer" onClick={() => { handleDelete(task.id) }}>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >
                                <path d="M9 3.75A1.75 1.75 0 0 1 10.75 2h2.5A1.75 1.75 0 0 1 15 3.75V4h4a1 1 0 1 1 0 2h-1.06l-.75 10.06A3 3 0 0 1 14.19 19H9.81a3 3 0 0 1-2.99-2.94L6.06 6H5a1 1 0 1 1 0-2h4v-.25ZM10.75 4h2.5v-.25h-2.5V4ZM8.06 6l.72 10.06A1 1 0 0 0 9.81 17h4.38a1 1 0 0 0 1.03-.94L15.94 6H8.06Zm2.44 2a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0V9a1 1 0 0 1 1-1Zm3 0a1 1 0 0 1 1 1v5a1 1 0 1 1-2 0V9a1 1 0 0 1 1-1Z" />
                            </svg>
                        </button>
                    </div>

                )
            })}


        </>
    )
}

export default Tasks
