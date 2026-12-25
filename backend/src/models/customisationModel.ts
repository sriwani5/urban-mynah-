export interface CustomisationRequest {
  id: string;
  productName: string;
  category: string;
  details: Record<string, string>;
  note: string;
  status: 'NEW' | 'IN_PROGRESS' | 'COMPLETED';
  createdAt: string;
}
