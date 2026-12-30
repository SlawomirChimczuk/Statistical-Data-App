import { useForm } from "react-hook-form";
import { raportDataSchema, RaportDataSchema } from "@/lib/schemas";
import { zodResolver } from "@hookform/resolvers/zod";

type GrenerateRaportFormProps = {
    reportDetails: RaportDataSchema
    setReportDetails: React.Dispatch<React.SetStateAction<RaportDataSchema>>
    setStep: React.Dispatch<React.SetStateAction<1 | 2 |3 >>;
}

export default function GenerateRaportFrom({reportDetails, setReportDetails, setStep} : GrenerateRaportFormProps) {

    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting},
        reset,
    } = useForm<RaportDataSchema>({
        resolver: zodResolver(raportDataSchema),
        defaultValues: reportDetails,
    });

    const onSubmit = async (data: RaportDataSchema) => {
        setReportDetails(data)
        setStep(3);
    }

    return (

        <div className='flex flex-col justify-between space-x-4 min-h-[calc(100vh-180px)]'>

            <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-y-2 justify-between min-h-[calc(100vh-180px)]">

                <div>
                    <div className="flex gap-1 mb-2">
                        <input 
                            type="text"
                            {...register('raportTitle')}
                            placeholder="Title"
                            className="px-4 py-2 bg-white rounded-xl lg:w-1/2 border border-mauve-200 shadow-xs transition duration-300 focus:outline-none focus:ring-0  focus:border-stone-800 "
                        />
                        {errors.raportTitle && (
                            <span className="text-rose-500 py-2 px-1 text-xs">{`${ errors.raportTitle.message}`}</span>
                        )}
                    </div>

                    <div className="flex gap-1 mb-2">
                        <input 
                            type="text" 
                            {...register('raportFirstName')}
                            placeholder="First Name"
                            className="px-4 py-2 bg-white rounded-xl lg:w-1/2 border border-mauve-200 shadow-xs transition duration-300 focus:outline-none focus:ring-0  focus:border-stone-800 "
                        />
                        {errors.raportFirstName && (
                            <span className="text-rose-500 py-2 px-1 text-xs">{`${errors.raportFirstName.message}`}</span>
                        )}
                    </div>

                    <div className="flex gap-1 mb-2">
                        <input 
                            type="text" 
                            {...register('raportLastName')}
                            placeholder="Last Name"
                            className="px-4 py-2 bg-white rounded-xl lg:w-1/2 border border-mauve-200 shadow-xs transition duration-300 focus:outline-none focus:ring-0  focus:border-stone-800 "
                        />
                        {errors.raportLastName && (
                            <span className="text-rose-500 py-2 px-1 text-xs">{`${errors.raportLastName.message}`}</span>
                        )}
                    </div>

                    <div className="flex gap-1 mb-2">
                        <input 
                            {...register('raportEmail')}
                            type="email"
                            placeholder="e-mail"
                            className="px-4 py-2 bg-white rounded-xl lg:w-1/2 border border-mauve-200 shadow-xs transition duration-300 focus:outline-none focus:ring-0  focus:border-stone-800 "
                        />
                        {errors.raportEmail && (
                            <span className="text-rose-500 py-2 px-1 text-xs">{`${errors.raportEmail.message}`}</span>
                        )}
                    </div>

                    <div className="flex gap-1 mb-2">
                        <select 
                            className="px-4 py-2 bg-white rounded-xl lg:w-1/2 border border-mauve-200 shadow-xs transition duration-300 focus:outline-none focus:ring-0  focus:border-stone-800"
                            {...register('raportSelectList')}
                        >
                            <option value="">Choose Category</option>
                            <option value="sales">Sales</option>
                            <option value="operations">Operations</option>
                            <option value="marketing">Marketing</option>
                            <option value="other">Other</option>
                        </select>
                        {errors.raportSelectList && (
                            <span className="text-rose-500 py-2 px-1 text-xs">{`${errors.raportSelectList.message}`}</span>
                        )}
                    </div>

                    <textarea 
                        {...register('raportNotes')}
                        className="px-4 py-2 bg-white rounded-xl lg:w-1/2 border border-mauve-200 shadow-xs transition duration-300 focus:outline-none focus:ring-0  focus:border-stone-800 "
                        placeholder="notes"
                    >
                    </textarea>
                </div>

                <div className="w-full flex justify-between">
                    <button
                        type="button"
                        onClick={() => setStep(1)} 
                        className={`cursor-pointer mt-3 px-5 py-2 bg-stone-800 text-white rounded-xl shadow-xs transition duration-300 hover:bg-stone-300 hover:text-stone-800 hover:border-stone-800 hover:shadow-md`}
                        >
                            Back
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`cursor-pointer mt-3 px-5 py-2 bg-stone-800 text-white rounded-xl shadow-xs transition duration-300 hover:bg-stone-300 hover:text-stone-800 hover:border-stone-800 hover:shadow-md`}
                    >
                        Next
                    </button>
                </div>
            </form>

        </div>
    )
}
