export interface Contact {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  state: string;
  pinCode: string;
}
