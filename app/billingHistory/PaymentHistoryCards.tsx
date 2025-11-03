import { PaymentData } from "./shared";
import Tag from "./cells/Tag";
import InvoiceDate from "./cells/InvoiceDate";
import Plan from "./cells/Plan";
import Amount from "./cells/Amount";

interface PaymentHistoryProps {
  paymentHistory: PaymentData[];
}

function PaymentHistoryCards({ paymentHistory }: PaymentHistoryProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      {paymentHistory.map(row => {
        return (
          <div key={row.invoice_url}>
            <table style={{ margin: "0 auto" }}>
              <tbody>
                <tr>
                  <th>Invoice</th>
                  <td>
                    <InvoiceDate dateString={row.created_at} />
                  </td>
                </tr>
                <tr>
                  <th>Status</th>
                  <td>
                    <Tag status={row.status} />
                  </td>
                </tr>
                <tr>
                  <th>Amount</th>
                  <td>
                    <Amount amount={row.amount} bold />
                  </td>
                </tr>
                <tr>
                  <th>Plan</th>
                  <td>
                    <Plan plan={row.plan} bold />
                  </td>
                </tr>
                <tr>
                  <td colSpan={2}>Download</td>
                </tr>
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}

export default PaymentHistoryCards;
