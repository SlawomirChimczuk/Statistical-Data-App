import z from "zod";

export const datasetSchema  = z.object({
    recordNameParent: z.string().min(5, 'Record should have at least 5 characters'),
    descriptionParent: z.string().min(3, 'Record should have at least 3 characters'),
});

export type DatasetSchema = z.infer<typeof datasetSchema >;

export const datasetChildSchema  = z.object({
    ParentRecordId: z.string().min(1, 'Please choose record name'),
    labelNameChild: z.string().min(5, 'Record should have at least 5 characters'),
    valueChild: z.number().min(0, 'Please add number above zero'),
});

export type DatasetChildSchema = z.infer<typeof datasetChildSchema >;

export const raportDataSchema = z.object({
    raportTitle: z.string().min(5, 'Title should have at least 5 characters'),
    raportFirstName: z.string().min(3, 'First Name should have at least 3 characters'),
    raportLastName: z.string().min(2, 'Last Name should have at least 2 characters'),
    raportSelectList: z.string().min(1, 'Wybierz jedną z opcji poniżej'),
    raportEmail: z.string().trim().min(1, "E-mail jest wyamgany").email('Niepoprawny adres e-mail'),
    raportNotes: z.string().optional(),
});

export type RaportDataSchema = z.infer<typeof raportDataSchema>;