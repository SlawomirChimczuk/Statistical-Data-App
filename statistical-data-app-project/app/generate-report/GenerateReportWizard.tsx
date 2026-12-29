'use client'

import { getChildData } from "@/lib/actions/recordsActions";
import { DatasetsListProps, FullRecordItem } from "@/lib/types";
import { ChangeEvent, Fragment, useState, useTransition } from "react";
import GenerateRaportSubRecordsTable from "./GenerateRaportSubRecordsTable";


export default function GenerateReportWizard({datasets} : DatasetsListProps) {

    const [step, setStep] = useState<1 | 2 | 3>(1);

    const [selectedCheckboxParentId, setSelectedCheckboxParentId] = useState<string>('');
    const [selectedChildIds, setSelectedChildIds] = useState<string[]>([]);
    const [isPending, startTransition] = useTransition();
    const [expandedParentId, setExpandedParentId] = useState<string | null>(null);
    const [loadedChildren, setLoadedChildren] = useState<Record<string, FullRecordItem[]>>({});

    
    function handleParentInputChange(e: ChangeEvent<HTMLInputElement>, elementId: string){

        if(!e.target.checked){
            setSelectedCheckboxParentId('');
            setSelectedChildIds([]);            
            return;
        }

        setSelectedCheckboxParentId(elementId);
        setExpandedParentId(elementId);

        if (loadedChildren[elementId]) {
            setSelectedChildIds(loadedChildren[elementId].map((c) => c.id));
            return;
        }

        startTransition(async () => {
            const records = await getChildData(elementId);
            setLoadedChildren((prev) => ({...prev, [elementId]: records}));
            setSelectedChildIds(records.map((c) => c.id));
        });          
    }

    function handleFetchChildData(id:string){

        if(expandedParentId === id){
            setExpandedParentId(null);            
            return;
        }

        setExpandedParentId(id);
        
        if(loadedChildren[id]) return;

        startTransition(async () => {
            const records = await getChildData(id);
            setLoadedChildren((prev) => ({...prev, [id]: records}));
        });
    }

    function handleChildToggle(parentId: string, childId: string){
        const updatedIds = selectedChildIds.includes(childId)
        ? selectedChildIds.filter(id => id !== childId)
        : [...selectedChildIds, childId];

        setSelectedChildIds(updatedIds);
        setSelectedCheckboxParentId(updatedIds.length > 0 ? parentId : '');
    }

    function goToGenerateRaportForm(){
        if(selectedChildIds.length === 0) return;
        setStep(2);
    }

    return (
        <div>

            <div className="mb-3 flex gap-4 text-xs font-medium text-mauve-400">
                <span className={step === 1 ? "text-stone-800 font-semibold" : ""}>
                    1. Select Data
                </span>
                <span> - </span>
                <span className={step === 2 ? "text-stone-800 font-semibold" : ""}>
                    2. Report Details
                </span>
                <span> - </span>
                <span className={step === 3 ? "text-stone-800 font-semibold" : ""}>
                    3. Summary
                </span>
            </div>

            {step === 1 && (
                <>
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
                                        <th className='py-3 text-xs font-medium'>
                                            Choose one
                                        </th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {datasets.map((record) => {

                                        const isChecked = selectedCheckboxParentId === record.id;                                
                                        const isDisabled = Boolean(selectedCheckboxParentId && !isChecked);

                                        return(
                                                
                                            <Fragment key={record.id}>
                                                <tr key={record.id}
                                                    className={'odd:bg-mauve-200 hover:bg-stone-300 cursor-pointer hover:border-stone-800 shadow-xs transition-colors duration-300'}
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
                                                    <td className="py-3 text-xs text-stone-800 text-center font-medium">
                                                        {record._count.records > 0 ? (
                                                            <button
                                                            type="button"
                                                            disabled={isDisabled}
                                                            onClick={() => handleFetchChildData(record.id)}
                                                            className="hover:text-emerald-500 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:text-stone-800"
                                                            >
                                                            {record._count.records} records - {expandedParentId === record.id ? "Collapse" : "Expand"}
                                                            </button>
                                                        ) : (
                                                            <span className="text-mauve-400">0</span>
                                                        )}
                                                    </td>
                                                    <td className='py-3 text-xs text-stone-800 text-center font-medium cursor-pointer'>
                                                        <input 
                                                            type="checkbox" 
                                                            checked={isChecked}
                                                            disabled={record._count.records === 0 ? true : isDisabled}
                                                            onChange={(e) => handleParentInputChange(e, record.id)}
                                                        />
                                                    </td>
                                                </tr>

                                                {expandedParentId === record.id && (
                                                <tr className="bg-stone-50 border-t border-mauve-200">
                                                    <td colSpan={7} className="p-4">
                                                    <GenerateRaportSubRecordsTable
                                                        records={loadedChildren[record.id]}
                                                        isLoading={isPending && !loadedChildren[record.id]}
                                                        selectedChildIds={selectedChildIds}
                                                        onToggleChild={(childId) => handleChildToggle(record.id, childId)}
                                                    />
                                                    </td>
                                                </tr>
                                                )}
                                            </Fragment>
                                        )
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="w-full flex justify-end">
                        <button
                            type="button"
                            disabled={selectedChildIds.length === 0}
                            className={`cursor-pointer mt-3 px-5 py-2 bg-stone-800 text-white rounded-xl shadow-xs transition duration-300 hover:bg-stone-300 hover:text-stone-800 hover:border-stone-800 hover:shadow-md
                                ${selectedChildIds.length === 0 ? 'pointer-events-none cursor-not-allowed opacity-50' : ''}
                                `}
                            onClick={() => goToGenerateRaportForm()}
                        >
                            Next
                        </button>
                    </div>
                </>
            )}

            {step === 2 && (
                <div>

                </div>
            )}


            {step === 3 && (
                <div>
                    
                </div>
            )}

        </div>
    )
}
