interface HeaderProps {
  title?: string;
  width?: number;
}

const Header = (props: HeaderProps) => {
  const { title, width } = props;
  const headerWidth = width ?? 17.5;

  return (
    <th
      style={{
        padding: "20px",
        fontSize: "13px",
        fontWeight: "normal",
        textAlign: "left",
        width: `${headerWidth}%`,
      }}
    >
      {title || null}
    </th>
  );
};

export default Header;
