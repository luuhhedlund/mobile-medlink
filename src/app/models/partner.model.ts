// Shape returned by the med-link-backend partners API (snake_case row).
export interface PartnerRow {
  id: number;
  trade_name: string;
  legal_name: string;
  cnpj: string;
  responsible: string;
  email: string;
  phone: string;
  mobile: string;
  cep: string;
  address: string;
  number: string;
  complement: string | null;
  neighborhood: string;
  city: string;
  state: string;
  business_hours: string;
  latitude: string | null;
  longitude: string | null;
  notes: string | null;
  status: 'pendente' | 'ativo' | 'inativo';
  created_at: string;
  updated_at: string;
}

// Body for POST /api/partners (public registration).
export interface CreatePartnerPayload {
  tradeName: string;
  legalName: string;
  cnpj: string;
  responsible: string;
  email: string;
  phone: string;
  mobile: string;
  cep: string;
  address: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  businessHours: string;
  latitude?: number | null;
  longitude?: number | null;
  notes?: string;
}
