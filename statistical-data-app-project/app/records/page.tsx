import React, { Suspense } from 'react'
import Sidebar from '../components/sidebar'
import RecordsList from './RecordsList';

export default function RecordsPage() {

    return (
      <div className='min-h-screen bg-mauve-100 ml-70'>
          <Sidebar />
          <main className='mx-14 py-8 '>
              <h2 className='text-3xl text-black'>
                  Records
              </h2>
              <p className='text-mauve-400'>Currently available records</p>

              <Suspense fallback={"Loading records..."}>
                <RecordsList /> 
              </Suspense>
          </main>
      </div>
    )
}
