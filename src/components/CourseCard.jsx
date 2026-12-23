import GradeCard from "./GradeCard";
import ScoreBreakdown from "./ScoreBreakdown";

const CourseCard = ({ course }) => {
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white">
      <GradeCard course={course} />
      <ScoreBreakdown items={course.breakdown} />
    </article>
  );
};

export default CourseCard;
