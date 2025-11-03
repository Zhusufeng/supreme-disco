import { capitalCase } from "case-anything";
interface TagProps {
  status: string;
}

const TAG_THEMES = {
  green: {
    textColor: "#15803d",
    backgroundColor: "#bbf7d0",
    borderColor: "#15803d",
  },
  gray: {
    textColor: "#525252",
    backgroundColor: "#e5e7eb",
    borderColor: "#9ca3af",
  },
};

const getTagTheme = (status: string) => {
  if (status === "paid") return TAG_THEMES.green;
  if (status === "pending") return TAG_THEMES.gray;
  return TAG_THEMES.gray;
};

const Tag = (props: TagProps) => {
  const { status } = props;

  const theme = getTagTheme(status);

  return (
    <div>
      <div
        style={{
          display: "inline",
          border: `1px solid ${theme.borderColor}`,
          color: theme.textColor,
          backgroundColor: theme.backgroundColor,
          borderRadius: "20px",
          padding: "2px 7px",
        }}
      >
        {capitalCase(status)}
      </div>
    </div>
  );
};

export default Tag;
