"use client";
import { useRouter } from 'next/navigation';
import type { AnalyticStatsProps } from './AnalyticsStats'


export default function AnalyticsDatasetsTable({datasets}: AnalyticStatsProps) {

    const router = useRouter();

    return (
        <div className='block p-6 bg-white rounded-xl border border-mauve-200 shadow-xs transition duration-300 grow'>
            <h2 className='text-sm text-center text-stone-800 font-semibold pb-3 lg:text-left'>
                Datasets Overview
            </h2>

            <div className='mt-6 bg-white rounded-lg border border-mauve-200 overflow-hidden'>
                <table className='w-full'>
                    <thead>
                        <tr className='font-light text-mauve-400 text-center'>
                            <th className='py-3 text-xs font-medium'>
                                Record Name
                            </th>
                            <th className='py-3 text-xs font-medium'>
                                Description
                            </th>
                            <th className='py-3 text-xs font-medium'>
                                Created At
                            </th>
                            <th className='py-3 text-xs font-medium'>
                                Updated At
                            </th>
                            <th className='py-3 text-xs font-medium'>
                                Record Id
                            </th>
                            <th className='py-3 text-xs font-medium'>
                                Sub-Records
                            </th>
                        </tr>
                    </thead>

                    <tbody>
                        {datasets.map((record) => {
                            return(
                                <tr key={record.id}
                                    className={'odd:bg-mauve-200 hover:bg-stone-300 cursor-pointer hover:border-stone-800 shadow-xs transition-colors duration-300'}
                                    onClick={() => router.push(`/records/${record.id}`)}
                                    >
                                    <td className='py-3 text-xs text-stone-800 text-center font-medium'>
                                        {record.name}
                                    </td>
                                    <td className='py-3 text-xs text-stone-800 text-center font-medium'>
                                        {record.description}
                                    </td>
                                    <td className='py-3 text-xs text-stone-800 text-center font-medium'>
                                        {new Date(record.createdAt).toLocaleTimeString()}
                                    </td>
                                    <td className='py-3 text-xs text-stone-800 text-center font-medium'>
                                        {new Date(record.updatedAt).toLocaleTimeString()}
                                    </td>
                                    <td className='py-3 text-xs text-stone-800 text-center font-medium'>
                                        {record.id}
                                    </td>
                                    <td className='py-3 text-xs text-stone-800 text-center font-medium'>
                                        {record._count.records}
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
