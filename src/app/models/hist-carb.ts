export interface HistCarb {
  id?: number;
  prix: number;
  date: string;
  station: { id: number; nom?: string };
  carburant: { id: number; nom?: string };
}