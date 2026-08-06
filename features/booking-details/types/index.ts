import { BookingItem } from "../../booking/types";

export interface BookingDetailsData extends BookingItem {
  address: string;
  specialist: {
    name: string;
    image: string;
    role: string;
  };
  paymentInfo: {
    subtotal: string;
    tax: string;
    total: string;
    method: string;
  };
  qrCode?: string;
}
