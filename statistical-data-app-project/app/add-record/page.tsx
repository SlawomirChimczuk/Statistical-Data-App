import React, { Suspense } from 'react'
import Sidebar from '../components/sidebar'
import AddRecordContext from './AddRecordContext'

export default function AddRecord() {


  return (
    <div className='min-h-screen bg-mauve-100 ml-70'>
        <Sidebar />
        <main className='mx-14 py-8'>
            <h2 className='text-3xl text-black'>
                Add Record
            </h2>
            <p className='text-mauve-400'>Get your current data information</p>

            <Suspense fallback={<div>Loading Add Record Data Context...</div>}>
                <AddRecordContext />
            </Suspense>
        </main>
    </div>
  )
}
