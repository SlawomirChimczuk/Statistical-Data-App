import Link from "next/link";
import prisma from "@/lib/actions/db";
import { removeDataset } from "@/lib/actions/recordsActions";

export default async function RecordsList() {
  const datasets = await prisma.dataset.findMany({
    include: {
      _count: {
        select: { records: true },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  if (datasets.length == 0) {
    return (
      <p className="mt-8 text-mauve-400">
        No datasets found. Go to Add Record to create one.
      </p>
    );
  }

  return (
    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {datasets.map((dataset) => (
        <div key={dataset.id} className="flex flex-col justify-between">
            <Link
              href={`/records/${dataset.id}`}
              className="block p-6 bg-white rounded-t-xl border border-mauve-200 shadow-xs transition duration-300 hover:border-stone-800 hover:shadow-md grow"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-xl font-semibold text-stone-800">
                  {dataset.name}
                </h3>
                <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-mauve-100 text-stone-800">
                  {dataset._count.records} records
                </span>
              </div>
    
              {dataset.description && (
                <p className="mt-2 text-sm text-mauve-400 line-clamp-2">
                  {dataset.description}
                </p>
              )}
    
              <p className="mt-4 text-xs text-mauve-400">
                Created: {dataset.createdAt.toLocaleDateString()}
              </p>
            </Link>
            <form action={removeDataset.bind(null, dataset.id)}>
                <button className="cursor-pointer w-full bg-stone-800 text-white rounded-b-xl shadow-xs transition duration-300 hover:bg-stone-300 hover:text-stone-800 hover:border-stone-800 hover:shadow-md">Delete</button>
            </form>
        </div>
      ))}
    </div>
  );
}