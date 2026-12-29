import React, { Suspense } from 'react'
import Sidebar from '../components/sidebar'
import GenerateRaportContext from './GenerateRaportContext'

export default function GenerateReport() {
  return (
    <div className='min-h-screen bg-mauve-100 ml-70'>
            <Sidebar />
            <main className='mx-14 py-8'>
                <h2 className='text-3xl text-black'>
                    Generate Raport
                </h2>
                <p className='text-mauve-400'>Get your current data information</p>
    
                <Suspense fallback={<div>Loading Add Raport Data Context...</div>}>
                    <GenerateRaportContext />
                </Suspense>
            </main>
        </div>
  )
}
