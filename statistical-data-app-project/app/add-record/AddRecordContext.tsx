import prisma from '@/lib/actions/db'
import AddRecordSwitcher from './AddRecordSwitcher';

export default async function AddRecordContext() {

    const datasets = await prisma.dataset.findMany({
        orderBy: { createdAt: "desc" },
        select: { id: true, name: true },

    });

    return (
        <div>
            <AddRecordSwitcher datasets={datasets}/>
        </div>
    )
}
