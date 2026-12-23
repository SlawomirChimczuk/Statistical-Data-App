'use client'

import { useState } from "react"
import AddRecordChildForm from "./AddRecordChildForm"
import AddRecordParentForm from "./AddRecordParentForm"

type DataOptionsProps = {
    id: string,
    name: string,
}

export  default function AddRecordSwitcher({datasets}: {datasets: DataOptionsProps[]}) {

    const [formType, setFormType] = useState<"parent" | "child">("parent")

    return (
        <div className="mt-6 space-y-6">
            <h2>
                Choose an option:
            </h2>

            <div className="flex">
                <div className="flex  gap-6">
                    <label className="flex pr-3 items-center gap-2 cursor-pointer text-sm font-medium text-stone-800">
                        <input 
                            type="radio"
                            value="parent"
                            checked={formType === "parent"}
                            name="recordType"
                            className="accent-stone-800"
                            onChange={() => setFormType("parent")}
                        />
                        Create New Dataset
                    </label>
                </div>


                <div className="flex gap-6">
                    <label className="flex items-center gap-2 cursor-pointer text-sm font-medium text-stone-800">
                        <input 
                            type="radio"
                            value="child"
                            checked={formType === "child"}
                            name="recordType"
                            className="accent-stone-800"
                            onChange={() => setFormType("child")}
                        />

                        Create New Sub-record
                    </label>
                </div>
            </div>

            {formType === "parent" 
            ?
                <AddRecordParentForm />
            :
                <AddRecordChildForm datasets={datasets} />
            }
        </div>
    )
}
