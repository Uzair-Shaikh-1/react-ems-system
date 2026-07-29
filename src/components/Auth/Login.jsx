import { React, useState } from 'react'

const Login = ({ handleLogin }) => {

    const [email, setemail] = useState('')
    const [password, setpassword] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        handleLogin(email, password)
        setemail('')
        setpassword('')
    }
    return (
        <div className='flex h-screen w-screen items-center justify-center'>
            <div className='border-2 border-emerald-600 p-20 rounded-xl' >
                <form
                    onSubmit={(e) => {
                        submitHandler(e)
                    }}
                    className='flex flex-col items-center justify-center gap-5'>
                    <input
                        value={email}
                        onChange={(e) => {
                            setemail(e.target.value)
                        }}
                        required

                        className='outline-none bg-transparent placeholder:text-gray-600 border-2 border-emerald-600 rounded-full py-3 px-5 text-xl ' type="email" placeholder='Enter your email' />
                    <input
                        value={password}
                        onChange={(e) => {
                            setpassword(e.target.value)
                        }}
                        required

                        className='outline-none bg-transparent placeholder:text-gray-600 border-2 border-emerald-600 rounded-full py-3 px-5 text-xl ' type="password" placeholder='Enter your password' />
                    <button className='text-white outline-none placeholder:text-white border-2 bg-emerald-600 rounded-full py-3 px-5 text-xl cursor-pointer'>Login</button>
                </form>
            </div>
        </div>
    )
}

export default Login