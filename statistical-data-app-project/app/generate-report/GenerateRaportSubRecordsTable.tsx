import { FullRecordItem } from "@/lib/types"

type SubRecordsTableProps = {
    records?: FullRecordItem[];
    isLoading: boolean;
    selectedChildIds: string[];
    onToggleChild: (childId: string) => void;
}

export default function GenerateRaportSubRecordsTable({records, isLoading, selectedChildIds, onToggleChild}: SubRecordsTableProps) {

    if (isLoading) {
        return <p className="text-xs text-mauve-400 text-center">Loading sub-records...</p>;
    }

    return (
        <>
            <div className="max-h-60 overflow-y-auto rounded-lg border border-mauve-200 bg-white">
                <table className="w-full">
                    <thead>
                    <tr className="border-b border-mauve-200 text-mauve-400 text-center bg-stone-50">
                        <th className="py-2 text-xs font-medium">Label</th>
                        <th className="py-2 text-xs font-medium">Value</th>
                        <th className="py-2 text-xs font-medium">Created At</th>
                        <th className="py-2 text-xs font-medium">Select</th>
                    </tr>
                    </thead>
                    <tbody>
                    {records?.map((child) => (
                        <tr key={child.id} className="border-b last:border-b-0 border-mauve-100 text-center">
                            <td className="py-2 text-xs text-stone-800">{child.label}</td>
                            <td className="py-2 text-xs text-stone-800">{child.value}</td>
                            <td className="py-2 text-xs text-stone-800">
                                {new Date(child.createdAt).toLocaleTimeString()}
                            </td>
                            <td className="py-2 text-xs text-stone-800">
                                <input 
                                    checked={selectedChildIds.includes(child.id)}
                                    onChange={() => onToggleChild(child.id)}
                                    className="cursor-pointer" 
                                    type="checkbox" 
                                />
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>
        </>
    )
}
