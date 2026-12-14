import TermSelect from "./termSelect";
import GradeSummary from "./GradeSummary";

const GradeHeader = () => {
  return (
    <div>
      <TermSelect /> <GradeSummary />
    </div>
  );
};

export default GradeHeader;
