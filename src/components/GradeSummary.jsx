const GradeSummary = ({ gpa = "0.00", courseCount = 0, totalCredits = 0 }) => {
  return (
    <div
      aria-label="สรุปผลการเรียน"
      className="flex flex-wrap items-center divide-x divide-slate-300"
    >
      <div className="flex items-baseline gap-1.5 pr-4 sm:pr-6">
        <span className="text-xs font-medium text-slate-500">GPA</span>
        <span className="text-2xl font-bold tracking-tight text-slate-900 tabular-nums">
          {gpa}
        </span>
      </div>
      <div className="flex items-baseline gap-1 px-4 text-sm text-slate-700 sm:px-6">
        <span className="font-bold text-slate-900 tabular-nums">
          {courseCount}
        </span>
        <span>วิชา</span>
      </div>
      <div className="flex items-baseline gap-1 pl-4 text-sm text-slate-700 sm:pl-6">
        <span className="font-bold text-slate-900 tabular-nums">
          {totalCredits}
        </span>
        <span>หน่วยกิต</span>
      </div>
    </div>
  );
};

export default GradeSummary;
