'use client'

import { DatasetsListProps, FullRecordItem } from "@/lib/types";
import { useState, useTransition } from "react";
import GenerateRaportList from "./GenerateRaportList";

import { RaportDataSchema } from "@/lib/schemas";
import GenerateRaportFrom from "./GenerateRaportFrom";
import GenerateRaportSummary from "./GenerateRaportSummary";


export default function GenerateReportWizard({datasets} : DatasetsListProps) {

    // Steps for each view in Wizard
    const [step, setStep] = useState<1 | 2 | 3>(1);

    // All actions for Step 1 in Wizard
    const [selectedCheckboxParentId, setSelectedCheckboxParentId] = useState<string>('');
    const [selectedChildIds, setSelectedChildIds] = useState<string[]>([]);
    const [isPending, startTransition] = useTransition();
    const [expandedParentId, setExpandedParentId] = useState<string | null>(null);
    const [loadedChildren, setLoadedChildren] = useState<Record<string, FullRecordItem[]>>({});

    const selectedDataset = datasets.find(d => d.id === selectedCheckboxParentId);

    const selectedRecords = (loadedChildren[selectedCheckboxParentId] ?? []).filter(record => selectedChildIds.includes(record.id));

    // All actions for Step 2 in Wizard
    const [reportDetails, setReportDetails] = useState<RaportDataSchema>({
        raportTitle: '',
        raportFirstName: '',
        raportLastName: '',
        raportEmail: '',
        raportSelectList: '',
        raportNotes: '',
    });
    
    // All actions for Step 3 in Wizard

    async function handleCreateFullReport() {
        
        const raportData = {
            ...reportDetails,
            datasetId: selectedDataset?.id ?? '',
            datasetNames: selectedDataset?.name ?? '',
            datasetDescription: selectedDataset?.description ?? null,
            records: selectedRecords,
        }

        console.log("Full Raport Data :", raportData);
        
    }
    
 


    return (
        <div>

            <div className="mb-3 flex gap-4 text-xs font-medium text-mauve-400">
                <span className={step === 1 ? "text-stone-800 font-semibold" : ""}>
                    1. Report Data From List
                </span>
                <span> - </span>
                <span className={step === 2 ? "text-stone-800 font-semibold" : ""}>
                    2. Report Details Form
                </span>
                <span> - </span>
                <span className={step === 3 ? "text-stone-800 font-semibold" : ""}>
                    3. Report Summary
                </span>
            </div>

            {step === 1 && (

                <GenerateRaportList
                    datasets={datasets}
                    setStep={setStep}
                    selectedCheckboxParentId={selectedCheckboxParentId}
                    setSelectedCheckboxParentId={setSelectedCheckboxParentId}
                    selectedChildIds={selectedChildIds}
                    setSelectedChildIds={setSelectedChildIds}
                    isPending={isPending}
                    startTransition={startTransition}
                    expandedParentId={expandedParentId}
                    setExpandedParentId={setExpandedParentId}
                    loadedChildren={loadedChildren}
                    setLoadedChildren={setLoadedChildren}
                />
                
            )}

            {step === 2 && (
                
                <GenerateRaportFrom
                    reportDetails={reportDetails}
                    setReportDetails={setReportDetails}
                    setStep={setStep}
                />

            )}


            {step === 3 && (
                
                <GenerateRaportSummary 
                    reportDetails={reportDetails}
                    selectedDataset={selectedDataset}
                    selectedRecords={selectedRecords}
                    setStep={setStep}
                    createFullReport={handleCreateFullReport}
                />

            )}

        </div>
    )
}
