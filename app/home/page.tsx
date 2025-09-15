import React from 'react'
import FormsHeader from './components/FormsHeader/FormsHeader'
import { FormsTable } from './components/FormsTable'


export default function page() {
  return (
    <div className='p-10 max-w-7xl mx-auto'>
        <FormsHeader />
        <FormsTable />
    </div>
  )
}
