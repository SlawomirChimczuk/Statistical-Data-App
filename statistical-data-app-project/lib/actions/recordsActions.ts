"use server"

import { revalidatePath } from "next/cache";
import prisma from "./db";
import { datasetChildSchema, DatasetChildSchema, DatasetSchema, datasetSchema } from "../schemas";

export default async function removeRecord(recordId: string, datasetId: string) {
    await prisma.record.delete({ where: { id: recordId } });
    revalidatePath(`/records/${datasetId}`);
    revalidatePath("/analytics");
}

export async function removeDataset(datasetId: string) {
    await prisma.dataset.delete({ where: { id: datasetId } });
    revalidatePath("/records");
    revalidatePath("/analytics");
}

export async function createDataset(data: DatasetSchema){

    const parsed = datasetSchema.safeParse(data);

    if(!parsed.success){
        return {error: "Validation create parent failed"};
    }

    try{
        await prisma.dataset.create({
            data:{
                name: parsed.data.recordNameParent,
                description: parsed.data.descriptionParent,
            }
        });

        revalidatePath("/records");
        revalidatePath("/analytics");
        revalidatePath("/add-record");

        return { success: true }
        
    } catch (error) {
        console.error(error);
        return { error: "Failed to create new dataset" };
    }
}

export async function createChildDataset(data: DatasetChildSchema){

    const parsed = datasetChildSchema.safeParse(data);

    if(!parsed.success){
        return {error: "Validation create child failed"};
    }

    
    try {
    await prisma.$transaction([
      prisma.record.create({
        data: {
          label: parsed.data.labelNameChild,
          value: parsed.data.valueChild,
          datasetId: parsed.data.ParentRecordId,
        },
      }),
      prisma.dataset.update({
        where: { id: parsed.data.ParentRecordId },
        data: { updatedAt: new Date() },
      }),
    ]);

    revalidatePath("/records");
    revalidatePath(`/records/${parsed.data.ParentRecordId}`);
    revalidatePath("/analytics");


    } catch (error){
        console.error("error", error);
        return { error: "Failed to create new dataset child" };
    }
}

export async function getChildData(datasetId: string) {
    return await prisma.record.findMany({
        where: {datasetId: datasetId},
        orderBy: { createdAt: "desc" },
    });
}