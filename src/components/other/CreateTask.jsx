import React, { useContext, useState } from 'react'
import NewTask from '../TaskList/NewTask'
import { AuthContext } from '../../context/Authprovider'

const CreateTask = () => {
    const [userData, setUserData] = useContext(AuthContext)

    const [taskTitle, settaskTitle] = useState('')
    const [taskDescription, settaskDescription] = useState("")
    const [TaskDate, setTaskDate] = useState("")
    const [asignTo, setasignTo] = useState("")
    const [category, setcategory] = useState("")

    const [Task, setTask] = useState({})

    const submitHandler = (e) => {
        e.preventDefault()

        setTask({ taskTitle, TaskDate, asignTo, category, taskDescription, active: false, NewTask: true, failed: false, completed: false })



        const data = userData

        data.forEach(function (e) {
            if (asignTo === e.firstName) {
                e.tasks.push(Task)
                e.taskCounts.newTask += 1
            }
        })

        localStorage.setItem("employees", JSON.stringify(data));
        setUserData(data)

        console.log(data)

        settaskTitle("")
        setTaskDate("")
        setasignTo("")
        setcategory("")
        settaskDescription("")
    }

    return (
        <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
            <form onSubmit={(e) => {
                submitHandler(e)
            }} className='flex flex-wrap w-ful items-start justify-between'>
                <div className='w-1/2 '>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Task Title</h3>
                        <input
                            value={taskTitle}
                            onChange={(e) => {
                                settaskTitle(e.target.value)
                            }}
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent  border-[1px] border-gray-400 mb-4' type="text" placeholder='Make A UI design' />
                    </div>
                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5' >Date</h3>
                        <input
                            value={TaskDate}
                            onChange={(e) => {
                                setTaskDate(e.target.value)
                            }}
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent  border-[1px] border-gray-400 mb-4' type="date" />
                    </div>

                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Assign to</h3>
                        <input
                            value={asignTo}
                            onChange={(e) => {
                                setasignTo(e.target.value)
                            }}
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent  border-[1px] border-gray-400 mb-4' type="text" placeholder='Employee Name' />
                    </div>

                    <div>
                        <h3 className='text-sm text-gray-300 mb-0.5'>Categorie</h3>
                        <input
                            value={category}
                            onChange={(e) => {
                                setcategory(e.target.value)
                            }}
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent  border-[1px] border-gray-400 mb-4' type="text" placeholder='Design, dev, etc' />
                    </div>
                </div>

                <div className='w-2/5 flex flex-col items-start'>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Description</h3>
                    <textarea
                        value={taskDescription}
                        onChange={(e) => {
                            settaskDescription(e.target.value)
                        }}
                        className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400 ' name="" id=""></textarea>
                    <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>Create Task</button>
                </div>




            </form>
        </div>
    )
}

export default CreateTask