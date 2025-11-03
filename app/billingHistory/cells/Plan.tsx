import { capitalCase } from "case-anything";

interface PlanProps {
  plan: string;
  bold?: boolean;
}

const Plan = (props: PlanProps) => {
  const { plan, bold } = props;
  const fontWeight = bold ? "bold" : "normal";
  return <div style={{ fontWeight }}>{capitalCase(plan)} plan</div>;
};

export default Plan;
