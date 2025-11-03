interface AmountProps {
  amount: number;
  bold?: boolean;
}

const Amount = (props: AmountProps) => {
  const { amount, bold } = props;
  const fontWeight = bold ? "bold" : undefined;
  const dollarAmount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);
  return <div style={{ fontWeight }}>{dollarAmount}</div>;
};

export default Amount;
