import PaymentHistoryTable from "./PaymentHistoryTable";
import PaymentHistoryCards from "./PaymentHistoryCards";
import { PaymentData, Device } from "./shared";

interface PaymentHistoryProps {
  paymentHistory: PaymentData[];
  device: Device;
}

const PaymentHistory = ({ paymentHistory, device }: PaymentHistoryProps) => {
  if (!paymentHistory.length) {
    return <div>Empty</div>;
  }
  if (device === Device.MOBILE) {
    return <PaymentHistoryCards paymentHistory={paymentHistory} />;
  }

  return <PaymentHistoryTable paymentHistory={paymentHistory} />;
};

export default PaymentHistory;
