interface DateCellProps {
  dateString: string;
}

export const formatDate = (dateStr: string) => {
  const event = new Date(dateStr);
  const options: Intl.DateTimeFormatOptions = {
    year: "numeric",
    month: "short",
    day: "numeric",
  };

  return event.toLocaleDateString("en-GB", options);
};

const InvoiceDate = (props: DateCellProps) => {
  const { dateString } = props;
  return <div style={{ fontWeight: "bold" }}>{formatDate(dateString)}</div>;
};

export default InvoiceDate;
