import React from 'react'

export type AnalyticDataProps = {
    id: string;
    name: string;
    description: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: {
    records: number;
  };
}

export type AnalyticStatsProps = {
    datasets: AnalyticDataProps[];
}

export default function AnalyticsStats({datasets} : AnalyticStatsProps) {

    const parentRecords = datasets.length;
    const subRecords = datasets.reduce((acc, sum) => acc + sum._count.records , 0);
    const totalEntries = parentRecords + subRecords;
    

    return (
        <div className='block p-6 bg-white rounded-xl border border-mauve-200 shadow-xs transition duration-300 grow'>
            <h2 className='text-sm text-center text-stone-800 font-semibold pb-2 lg:pb-10 lg:text-left'>
                Key Performance Indicator
            </h2>
            <div className='grid grid-cols-1 lg:grid-cols-3 gap-6 text-sm text-mauve-400'>
                <div className='text-center'>
                    <h3>
                        Parent Records
                    </h3>
                    <div className='text-5xl'>
                        {parentRecords}
                    </div>
                </div>
                <div className='text-center'>
                    <h3>
                        Sub-records
                    </h3>
                    <div className='text-5xl'>
                        {subRecords}
                    </div>
                </div>
                <div className='text-center'>
                    <h3>
                        Total Entries
                    </h3>
                    <div className='text-5xl'>
                        {totalEntries}
                    </div>
                </div>
            </div>
        </div>
    )
}
