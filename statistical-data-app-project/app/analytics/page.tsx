import React from 'react'
import Sidebar from '../components/sidebar'

export default function AnalyticsPage() {
  return (
    <div className='min-h-screen bg-mauve-100 ml-70'>
        <Sidebar />
        <main className='mx-14 py-8 '>
            <h2 className='text-3xl text-black'>
                Analitics
            </h2>
            <p className='text-mauve-400'>Get your current data informations</p>
        </main>
    </div>
  )
}
