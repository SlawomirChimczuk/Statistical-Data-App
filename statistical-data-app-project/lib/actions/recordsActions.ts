"use server"

import { revalidatePath } from "next/cache";
import prisma from "./db";



export default async function removeRecord(recordId: string, datasetId: string) {
    await prisma.record.delete({ where: { id: recordId } });
    revalidatePath(`/records/${datasetId}`);
}

export async function removeDataset(datasetId: string) {
    await prisma.dataset.delete({ where: { id: datasetId } });
    revalidatePath(`/records`);
}