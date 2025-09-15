import React from 'react'
import LoginHeader from './components/LoginHeader/LoginHeader'
import LoginForm from './components/LoginForm/LoginForm'

const page = () => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen bg-gray-100 border border-gray-300 p-6 rounded-lg shadow-md'>
      <LoginHeader />
      <LoginForm />
    </div>
  )
}

export default page