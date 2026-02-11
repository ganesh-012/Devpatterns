"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from "sonner"

export default function Register() {
    const router = useRouter()
    const [loading , setLoading] = useState(false)

    const [data, setData] = useState({
        email : '',
        name : '',
        password : ''
     })
     const handleRegister = async(e : any) => {
        e.preventDefault();
        setLoading(true)

        const response = await fetch('/api/register', {
            method : 'POST',
            headers : {
                'Content-Type' : 'application/json'
            },
            body : JSON.stringify(data)
        })

        setLoading(false)

        const user = await response.json();

        if(!response.ok){
            toast.error(user.error)
        }else{
          toast.success(user.message)
          router.push('/auth/login')
        }
     }
  return (
    <>
      <div className="flex h-screen w-full flex-col justify-center">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <h2 className="text-center text-2xl/9 font-bold">
            Create your account
          </h2>
        </div>

        <div className="mt-5 sm:mx-auto sm:w-full sm:max-w-sm">
          <form action="#" method="POST" className="space-y-6" onSubmit={handleRegister}>
            <div>
              <label
                className="block text-sm/6 font-medium"
              >
                Email
              </label>
              <div className="mt-2">
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  onChange={(e) => setData({...data, email : e.target.value})}
                  className="block w-full rounded-md px-3 py-1.5 text-base outline-1 -outline-offset-1 ocus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <label
                className="block text-sm/6 font-medium"
              >
                Username
              </label>
              <div className="mt-2">
                <input
                  id="name"
                  type="text"
                  name="name"
                  required
                  onChange={(e) => setData({...data, name : e.target.value})}
                  className="block w-full rounded-md px-3 py-1.5 text-base outline-1 -outline-offset-1 ocus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  className="block text-sm/6 font-medium"
                >
                  Password
                </label>
                <div className="text-sm">
                  <a
                    href="#"
                    className="font-semibold text-indigo-400 hover:text-indigo-300"
                  >
                    Forgot password?
                  </a>
                </div>
              </div>
              <div className="mt-2">
                <input
                  id="password"
                  type="password"
                  name="password"
                  required
                    onChange={(e) => setData({...data, password : e.target.value})}
                  className="block w-full rounded-md px-3 py-1.5 text-base outline-1 -outline-offset-1 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
                />
              </div>
            </div>

            <div>
              <button
                type='submit'
                className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                { loading ? "signin in" : 'Signup'}
              </button>
            </div>
          </form>

          <p className="mt-5 text-center text-sm/6">
            Already registered? 
            <a
              href="/auth/login"
              className="font-semibold text-indigo-400 hover:text-indigo-300"
            >
              Login
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
