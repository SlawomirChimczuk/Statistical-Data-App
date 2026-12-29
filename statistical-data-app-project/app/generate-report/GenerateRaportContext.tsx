import prisma from '@/lib/actions/db'
import React from 'react'
import GenerateReportWizard from './GenerateReportWizard';

export default async function GenerateRaportContext() {

    const datasets = await prisma.dataset.findMany({
        orderBy: { createdAt: "desc" },
        include: {_count: {select: {records: true}}},
    });

    return (
        <div className='mt-6'>
            <GenerateReportWizard datasets={datasets} />
        </div>
    )
}
