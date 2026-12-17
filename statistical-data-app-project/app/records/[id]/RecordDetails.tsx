import prisma from '@/lib/actions/db';
import { notFound } from 'next/navigation';
import { SingleRecordPageProps } from './page';
import removeRecord from '@/lib/actions/recordsActions';
import Link from 'next/link';
import RecordGraph from './RecordGraph';

export default async function RecordDetails({params}: { params: Promise<{id: string}>}) {

    const { id } = await params;

    const dataset = await prisma.dataset.findUnique({
        where: {id},
        include: {
            records: {
                orderBy: {recordedAt: "asc"}
            }
        }
    });

    if (!dataset) {
        notFound();
    }
    
    const records = dataset.records;

    return (
  

    <div className='min-h-screen bg-mauve-100'>
            <main className='mx-14 py-8 '>
                {/* Back Link */}
                <Link
                    href="/records"
                    className="inline-flex items-center gap-1.5 mb-6 text-sm font-medium text-mauve-400 hover:text-stone-800 transition-colors duration-200"
                >Back to Records</Link>

                 {/* Record Data */}
                <h2 className='text-3xl text-black'>
                Record Details
                </h2>
                <p className='text-mauve-400'>Current details from record: {dataset.name}</p>
                <p className='text-mauve-400'>{dataset.id}</p>
                    

                {/* Graph */}
                {records.length > 0 && <RecordGraph records={records} />}


                {/* Table */}
                { records.length !== 0 ?
                    <div className='mt-6 bg-white rounded-lg border border-mauve-200 overflow-hidden'>
                        <table className='w-full'>
                            <thead>
                                <tr className='font-light text-mauve-400 text-center'>
                                    <th className='py-3 text-xs font-medium'>
                                        Record Name
                                    </th>
                                    <th className='py-3 text-xs font-medium'>
                                        Create At
                                    </th>
                                    <th className='py-3 text-xs font-medium'>
                                        Value
                                    </th>
                                    <th className='py-3 text-xs font-medium'>
                                        Record Id
                                    </th>
                                    <th className='py-3 text-xs font-medium'>
                                        Remove
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {records.map((record) => {
                                    return(
                                        <tr key={record.id} className={'odd:bg-mauve-200 hover:bg-stone-300 hover:border-stone-800 shadow-xs transition-colors duration-300'}>
                                            <td className='py-3 text-xs text-stone-800 text-center font-medium'>
                                                {record.label}
                                            </td>
                                            <td className='py-3 text-xs text-stone-800 text-center font-medium'>
                                                {record.createdAt.toLocaleTimeString()}
                                            </td>
                                            <td className='py-3 text-xs text-stone-800 text-center font-medium'>
                                                {record.value}
                                            </td>
                                            <td className='py-3 text-xs text-stone-800 text-center font-medium'>
                                                {record.id}
                                            </td>
                                            <td className='text-xs text-stone-800 text-center font-medium'>
                                                <form action={removeRecord.bind(null, record.id, dataset.id)}>
                                                    <button type="submit" className='hover:text-rose-500 cursor-pointer py-3 px-3'>Delete</button>
                                                </form>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>

                    :

                    <p className="mt-6 text-sm text-mauve-400">No records in this dataset yet.</p>
                }
            </main>
        </div>
    )
}
