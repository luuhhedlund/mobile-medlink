// Shape returned by the med-link-backend requests API (snake_case row with
// joined donation info).
export type RequestStatus =
  | 'pendente'
  | 'aprovado'
  | 'recusado'
  | 'entregue'
  | 'cancelado';

export interface RequestRow {
  id: number;
  beneficiary_id: number;
  donation_id: number;
  status: RequestStatus;
  requested_at: string;
  created_at: string;
  updated_at: string;
  donation_name?: string;
  donation_status?: string;
}
