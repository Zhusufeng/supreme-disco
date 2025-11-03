export enum Device {
  MOBILE = "mobile",
  TABLET = "tablet",
  DESKTOP = "desktop",
}

export interface WindowDimensions {
  width: number;
  height: number;
  device: Device;
}

export interface PaymentData {
  created_at: string;
  status: string;
  amount: number;
  plan: string;
  invoice_url: string;
}
