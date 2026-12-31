import { RaportDataSchema } from "@/lib/schemas";
import { DatasetsWithCount, FullRecordItem } from "@/lib/types";

type GenerateRaportSummaryProps = {
    reportDetails: RaportDataSchema;
    selectedDataset?: DatasetsWithCount;
    selectedRecords: FullRecordItem[];
    setStep: React.Dispatch<React.SetStateAction<1 | 2 | 3>>;
    createFullReport: () => void;
    isSubmitting?: boolean;
};


export default function GenerateRaportSummary({
    reportDetails,
    selectedDataset,
    selectedRecords,
    setStep,
    createFullReport,
    isSubmitting = false,
}: GenerateRaportSummaryProps) {

    return (
        <div className="flex flex-col justify-between min-h-[calc(100vh-180px)] space-y-6">

            <div className="space-y-6">
                
                <div className="p-6 bg-white rounded-xl border border-mauve-200 shadow-xs">
                    <div className="flex items-center justify-between border-b border-mauve-200 pb-3 mb-4">
                        <h2 className="text-sm font-semibold text-stone-800">
                        Report Details
                        </h2>
                        <span className="px-2.5 py-0.5 text-xs font-medium rounded-full bg-mauve-200 text-stone-800 capitalize">
                        {reportDetails.raportSelectList || "Uncategorized"}
                        </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                        <div>
                        <span className="text-mauve-400 block">Report Title</span>
                        <span className="text-stone-800 font-medium text-sm">
                            {reportDetails.raportTitle || "-"}
                        </span>
                        </div>

                        <div>
                        <span className="text-mauve-400 block">Author</span>
                        <span className="text-stone-800 font-medium text-sm">
                            {reportDetails.raportFirstName} {reportDetails.raportLastName}
                        </span>
                        </div>

                        <div>
                        <span className="text-mauve-400 block">E-mail</span>
                        <span className="text-stone-800 font-medium">
                            {reportDetails.raportEmail || "-"}
                        </span>
                        </div>

                        {reportDetails.raportNotes && (
                        <div className="md:col-span-2">
                            <span className="text-mauve-400 block">Notes</span>
                            <p className="text-stone-800 mt-1 whitespace-pre-line">
                            {reportDetails.raportNotes}
                            </p>
                        </div>
                        )}
                    </div>
                </div>

                <div className="p-6 bg-white rounded-xl border border-mauve-200 shadow-xs">
                    <div className="flex items-center justify-between pb-3">
                        <div>
                        <h2 className="text-sm font-semibold text-stone-800">
                            Dataset: {selectedDataset?.name ?? "None selected"}
                        </h2>
                        {selectedDataset?.description && (
                            <p className="text-xs text-mauve-400 mt-0.5">
                            {selectedDataset.description}
                            </p>
                        )}
                        </div>
                        <span className="text-xs font-medium text-mauve-400">
                        {selectedRecords.length} selected records
                        </span>
                    </div>

                    <div className="mt-4 bg-white rounded-lg border border-mauve-200 overflow-hidden">
                        <table className="w-full">
                            <thead>
                                <tr className="font-light text-mauve-400 text-center border-b border-mauve-200 bg-stone-50">
                                <th className="py-2.5 text-xs font-medium">Label</th>
                                <th className="py-2.5 text-xs font-medium">Value</th>
                                <th className="py-2.5 text-xs font-medium">Recorded At</th>
                                </tr>
                            </thead>
                            <tbody>
                                {selectedRecords.map((record) => (
                                <tr
                                    key={record.id}
                                    className="odd:bg-mauve-200 text-center text-xs text-stone-800 font-medium"
                                >
                                    <td className="py-2.5">{record.label}</td>
                                    <td className="py-2.5">{record.value}</td>
                                    <td className="py-2.5">
                                    {new Date(record.recordedAt).toLocaleString()}
                                    </td>
                                </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>


            <div className="w-full flex justify-between">
                <button
                    type="button"
                    onClick={() => setStep(2)}
                    disabled={isSubmitting}
                    className="cursor-pointer mt-3 px-5 py-2 bg-stone-800 text-white rounded-xl shadow-xs transition duration-300 hover:bg-stone-300 hover:text-stone-800 hover:border-stone-800 hover:shadow-md disabled:opacity-50"
                >
                    Back
                </button>

                <button
                    type="button"
                    onClick={createFullReport}
                    disabled={isSubmitting || selectedRecords.length === 0}
                    className="cursor-pointer mt-3 px-5 py-2 bg-stone-800 text-white rounded-xl shadow-xs transition duration-300 hover:bg-stone-300 hover:text-stone-800 hover:border-stone-800 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? "Creating..." : "Create Report"}
                </button>
            </div>
        </div>
    )
}
