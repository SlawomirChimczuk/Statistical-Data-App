"use server"

import { revalidatePath } from "next/cache";
import prisma from "./db";
import { datasetChildSchema, DatasetChildSchema, DatasetSchema, datasetSchema, RaportDataSchema, raportDataSchema } from "../schemas";
import { FullRecordItem } from "../types";
import { redirect } from "next/navigation";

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

export async function createReport(payload: {
    reportDetails: RaportDataSchema;
    datasetName: string;
    datasetDescription: string | null;
    selectedRecords: FullRecordItem[];
}) {
    const parsed = raportDataSchema.safeParse(payload.reportDetails);

    if (!parsed.success || payload.selectedRecords.length === 0) {
        return { error: "Validation failed or no records selected" };
    }

    try {
        await prisma.report.create({
            data: {
                title: parsed.data.raportTitle,
                firstName: parsed.data.raportFirstName,
                lastName: parsed.data.raportLastName,
                email: parsed.data.raportEmail,
                category: parsed.data.raportSelectList,
                notes: parsed.data.raportNotes || null,
                datasetName: payload.datasetName,
                datasetDescription: payload.datasetDescription,
                recordsSnapshot: JSON.stringify(payload.selectedRecords),
            },
        });
    } catch (error) {
        console.error("Failed to create report:", error);
        return { error: "Failed to save report to database" };
    }

    revalidatePath("/reports");
    redirect("/reports");
}


