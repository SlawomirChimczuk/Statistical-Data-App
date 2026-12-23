'use client'

import { createDataset } from "@/lib/actions/recordsActions";
import { datasetSchema, DatasetSchema } from "@/lib/schemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form"


export default function AddRecordParentForm() {

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        reset,
    } = useForm<DatasetSchema>({
        resolver: zodResolver(datasetSchema),
    });

    const onSubmit = async (data : DatasetSchema) => {

        await createDataset(data);

        reset();
    };

    return (
        <div className='flex flex-col space-x-4'>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-y-2">
                <div className="flex gap-1">
                    <input 
                        {...register('recordNameParent')}
                        type="text"
                        placeholder="Record Name"
                        className="px-4 py-2 bg-white rounded-xl lg:w-1/2 border border-mauve-200 shadow-xs transition duration-300 focus:outline-none focus:ring-0  focus:border-stone-800 "
                    />
                    {errors.recordNameParent &&(
                        <span className="text-rose-500 py-2 px-1 text-xs">{`${errors.recordNameParent.message}`}</span>
                    )}
                </div>

                <div className="flex gap-1">
                    <input 
                        {...register('descriptionParent')}
                        type="text"
                        placeholder="Record Description"
                        className="px-4 py-2 bg-white rounded-xl lg:w-1/2 border border-mauve-200 shadow-xs transition duration-300 focus:outline-none focus:ring-0  focus:border-stone-800 "
                    />
                    {errors.descriptionParent &&(
                        <span className="text-rose-500 py-2 px-1 text-xs">{`${errors.descriptionParent.message}`}</span>
                    )}
                </div>

                <button 
                    type="submit" 
                    className="cursor-pointer lg:w-1/2 p-2 bg-stone-800 text-white rounded-xl shadow-xs transition duration-300 hover:bg-stone-300 hover:text-stone-800 hover:border-stone-800 hover:shadow-md"
                    disabled={isSubmitting}
                    >
                        Create Record
                    </button>
            </form>
        </div>
    )
}
