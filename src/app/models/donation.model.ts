// Shapes returned by the med-link-backend donations API.

// Item returned by GET /api/donations (list view — camelCase, photo as a data
// URI loaded straight from the database).
export interface DonationListItem {
  id: number;
  donorId: number;
  name: string;
  activeIngredient: string;
  concentration: string;
  dosageForm: string;
  laboratory: string;
  category: string;
  tarja: string;
  quantity: number;
  expirationDate: string;
  requiresPrescription: boolean;
  status: 'pendente' | 'aprovado' | 'recusado' | 'concluido';
  pickupPointId: number | null;
  pickupPointName: string | null;
  donorName: string | null;
  donorAddress: string;
  indication: string | null;
  contraindication: string | null;
  careNotes: string | null;
  photo: string | null;
  createdAt: string;
}

// Full detail returned by GET /api/donations/:id (camelCase, photo as data URI).
export interface PublicDonation {
  id: number;
  donorId: number;
  name: string;
  activeIngredient: string;
  concentration: string;
  dosageForm: string;
  laboratory: string;
  category: string;
  tarja: string;
  quantity: number;
  lote: string | null;
  expirationDate: string;
  description: string | null;
  donorAddress: string;
  sealed: boolean;
  originalPackaging: boolean;
  requiresPrescription: boolean;
  photo: string | null;
  photoName: string | null;
  photoType: string | null;
  indication: string | null;
  contraindication: string | null;
  careNotes: string | null;
  status: 'pendente' | 'aprovado' | 'recusado' | 'concluido';
  pickupPointId: number | null;
  pickupPointName: string | null;
  pickupPointAddress: string | null;
  createdAt: string;
  updatedAt: string;
}

// Body for POST /api/donations.
export interface CreateDonationPayload {
  name: string;
  activeIngredient: string;
  concentration: string;
  dosageForm: string;
  laboratory: string;
  category: string;
  tarja: string;
  quantity: number;
  lote?: string;
  expirationDate: string;
  description?: string;
  donorAddress: string;
  sealed: true;
  originalPackaging: true;
  requiresPrescription: boolean;
  photoBase64: string;
  photoName: string;
  photoType: string;
  indication?: string;
  contraindication?: string;
  careNotes?: string;
}
