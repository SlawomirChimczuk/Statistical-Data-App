export type DatasetsWithCount = {
    id: string;
    name: string;
    description: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: {
        records: number;
    };
};

export type DatasetsListProps = {
    datasets: DatasetsWithCount[];
};

export type RecordItem = {
    id: string;
    label: string;
    value: number;
    recordedAt: Date;
};

export type FullRecordItem = RecordItem & {
    datasetId: string;
    createdAt: Date;
}