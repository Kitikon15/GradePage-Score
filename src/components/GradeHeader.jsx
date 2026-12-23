import TermSelect from "./TermSelect";
import GradeSummary from "./GradeSummary";

const GradeHeader = ({
  university,
  terms,
  selectedTerm,
  onTermChange,
  summary,
}) => {
  return (
    <section className="rounded-xl border border-slate-300 bg-slate-100/80 p-4 sm:p-5">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs text-slate-500">{university}</p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            ตรวจสอบคะแนนและเกรด
          </h1>
        </div>
        <div className="md:w-56">
          <TermSelect
            terms={terms}
            selectedTerm={selectedTerm}
            onChange={onTermChange}
          />
        </div>
      </div>

      <div className="my-4 border-t border-slate-300" />

      <GradeSummary
        gpa={summary.gpa}
        courseCount={summary.courseCount}
        totalCredits={summary.totalCredits}
      />
    </section>
  );
};

export default GradeHeader;
