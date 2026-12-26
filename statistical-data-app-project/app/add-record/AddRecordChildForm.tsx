'use client'

import { createChildDataset } from "@/lib/actions/recordsActions";
import { DatasetChildSchema, datasetChildSchema } from "@/lib/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

export type AddRecordDataProps = {
    id: string;
    name: string;
}

export type AddRecordChildFormProps = {
    datasets: AddRecordDataProps[];
}

export default function AddRecordChildForm({datasets} : AddRecordChildFormProps) {

    const {
        register,
        formState: {errors, isSubmitting},
        reset,
        handleSubmit,

    } = useForm<DatasetChildSchema>({
        resolver:zodResolver(datasetChildSchema)
    });

    const onSubmit = async (data: DatasetChildSchema) => {

        await createChildDataset(data);
        
        reset();
    } 
    

    return (
        <div className='flex flex-col space-x-4'>
            
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-y-2">
                <div className="text-sm text-mauve-400">Choose dataset to add sub-record</div>

                <div className="flex gap-1">
                    <select 
                        className="px-4 py-2 bg-white rounded-xl lg:w-1/2 border border-mauve-200 shadow-xs transition duration-300 focus:outline-none focus:ring-0  focus:border-stone-800"
                        {...register("ParentRecordId", {required: true})}
                        >
                            <option value="">Select a dataset...</option>
                            {datasets.map((data) => (
                                <option key={data.id} value={data.id}>
                                    {data.name}
                                </option>
                        ))}
                    </select>
                    {errors.ParentRecordId && (
                        <span className="text-rose-500 py-2 px-1 text-xs">{`${errors.ParentRecordId.message}`}</span>
                    )}
                </div>

                <div className="flex gap-1">
                    <input 
                        {...register("labelNameChild")}
                        type="text"
                        placeholder="Sub-record Label Name"
                        className="px-4 py-2 bg-white rounded-xl lg:w-1/2 border border-mauve-200 shadow-xs transition duration-300 focus:outline-none focus:ring-0  focus:border-stone-800"
                    />
                    {errors.labelNameChild && (
                        <span className="text-rose-500 py-2 px-1 text-xs">{`${errors.labelNameChild.message}`}</span>
                    )}
                </div>

                <div className="flex gap-1">
                    <input
                        {...register("valueChild", { valueAsNumber: true })}
                        type="number"
                        step="any"
                        placeholder="Sub-record Value"
                        className="px-4 py-2 bg-white rounded-xl lg:w-1/2 border border-mauve-200 shadow-xs transition duration-300 focus:outline-none focus:ring-0  focus:border-stone-800"
                    />
                    {errors.valueChild && (
                        <span className="text-rose-500 py-2 px-1 text-xs">{`${errors.valueChild.message}`}</span>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="cursor-pointer lg:w-1/2 p-2 bg-stone-800 text-white rounded-xl shadow-xs transition duration-300 hover:bg-stone-300 hover:text-stone-800 hover:border-stone-800 hover:shadow-md"
                >
                    Create Sub-record
                </button>

            </form>
        </div>
    )
}
