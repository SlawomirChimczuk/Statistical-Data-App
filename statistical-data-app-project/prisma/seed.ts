import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient();

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function main(): Promise<void> {
 
  await prisma.dataset.deleteMany();

  const parentsCount = 25;
  let totalRecordsCreated = 0;

  for (let i = 0; i < parentsCount; i++) {
    const childrenCount = getRandomInt(3, 15);
    totalRecordsCreated += childrenCount;

    const datasetData: Prisma.DatasetCreateInput = {
      name: `Record ${i + 1}`,
      description: `Description ${i + 1} - statistical dataset sample`,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * (i * 3)),
      records: {
        create: Array.from({ length: childrenCount }).map((_, j) => ({
          label: `Entry ${j + 1}`,
          value: Number((Math.random() * 90 + 10).toFixed(2)),
          recordedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * (j * 2)),
        })),
      },
    };

    await prisma.dataset.create({
      data: datasetData,
    });
  }

  console.log("Seed data created successfully!");
  console.log(`Created ${parentsCount} datasets with ${totalRecordsCreated} total child records.`);
}


main()
  .catch((e: unknown) => {
    console.error("Error while seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });