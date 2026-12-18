import prisma from "@/lib/actions/db"
import AnalyticsStats from "./AnalyticsStats";
import AnalyticsPieChart from "./AnalyticsPieChart";
import AnalyticsDatasetsTable from "./AnalyticsDatasetsTable";


export default async function AnalyticsContext() {

    const datasets = await prisma.dataset.findMany({
        include: {_count: {select: {records: true}}},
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
        <div className="mt-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <AnalyticsStats datasets={datasets}/>
                <AnalyticsPieChart datasets={datasets}/>
            </div>

            <div className="grid grid-cols-1">
                <AnalyticsDatasetsTable datasets={datasets}/> 
            </div>
        </div>
    )
}
