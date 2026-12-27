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