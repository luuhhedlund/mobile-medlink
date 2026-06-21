// Shapes returned by the med-link-backend users/auth API.

export type Role = 'USER' | 'PROFESSIONAL' | 'ADMIN';
export type UserStatus = 'ativo' | 'bloqueado';

// Returned by GET /api/auth/me and GET /api/users/:id (camelCase, blobs as data URIs).
export interface PublicUser {
  id: number;
  name: string;
  cpf: string;
  birthDate: string;
  phone: string;
  email: string;
  cep: string;
  address: string;
  number: string;
  complement: string | null;
  neighborhood: string;
  city: string;
  state: string;
  susCardNumber: string;
  partnerId: number | null;
  identityDocument: string | null;
  identityDocumentName: string | null;
  identityDocumentType: string | null;
  photo: string | null;
  photoName: string | null;
  photoType: string | null;
  role: Role;
  status: UserStatus;
  createdAt: string;
  updatedAt: string;
}

// Row returned by GET /api/users (admin list — snake_case, no BLOBs).
export interface UserListRow {
  id: number;
  name: string;
  cpf: string;
  email: string;
  phone: string;
  role: Role;
  status: UserStatus;
  created_at: string;
}

// Body for POST /api/auth/register.
export interface RegisterPayload {
  name: string;
  cpf: string;
  birthDate: string;
  phone: string;
  email: string;
  password: string;
  cep: string;
  address: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
  susCardNumber: string;
  identityDocumentBase64: string;
  identityDocumentName: string;
  identityDocumentType: string;
  photoBase64?: string;
  photoName?: string;
  photoType?: string;
}
