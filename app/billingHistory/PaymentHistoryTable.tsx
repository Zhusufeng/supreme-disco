import { PaymentData } from "./shared";
import Tag from "./cells/Tag";
import InvoiceDate from "./cells/InvoiceDate";
import Plan from "./cells/Plan";
import Amount from "./cells/Amount";
import Header from "./cells/Header";

interface PaymentHistoryProps {
  paymentHistory: PaymentData[];
}

const PaymentHistoryTable = ({ paymentHistory }: PaymentHistoryProps) => {
  return (
    <table
      style={{
        width: "100%",
        tableLayout: "fixed",
        border: "1px solid #e5e5e5",
        borderTopLeftRadius: "20px",
        borderTopRightRadius: "20px",
      }}
    >
      <thead>
        <tr>
          <Header title="Invoice" />
          <Header title="Status" />
          <Header title="Amount" />
          <Header title="Plan" />
          <Header width={30} />
        </tr>
      </thead>

      <tbody>
        {paymentHistory.map(row => {
          return (
            <tr
              key={row.invoice_url}
              style={{
                border: "1px solid #e5e5e5",
              }}
            >
              <td style={{ padding: "20px" }}>
                <InvoiceDate dateString={row.created_at} />
              </td>
              <td style={{ padding: "20px" }}>
                <Tag status={row.status} />
              </td>
              <td style={{ padding: "20px" }}>
                <Amount amount={row.amount} />
              </td>
              <td style={{ padding: "20px" }}>
                <Plan plan={row.plan} />
              </td>
              <td style={{ padding: "20px" }}>
                <div style={{ textAlign: "right" }}>Download</div>
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
};

export default PaymentHistoryTable;
