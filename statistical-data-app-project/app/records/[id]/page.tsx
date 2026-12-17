import React, { Suspense } from 'react'
import RecordDetails from './RecordDetails';

export interface SingleRecordPageProps {
    params: Promise<{id: string}>
}

export default function RecordSubPage({params}: SingleRecordPageProps) {
    
  return (
    <div>
        <Suspense fallback={"Loading Single Record..."}>
            <RecordDetails params={params}/>
        </Suspense>
    </div>
  )
}
