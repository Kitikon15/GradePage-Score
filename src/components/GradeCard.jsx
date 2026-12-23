const GradeCard = ({ course }) => {
  return (
    <div className="flex-1 p-4">
      <div className="flex items-center gap-1.5 text-xs text-slate-500">
        <span className="font-medium text-slate-600">{course.code}</span>
        <span aria-hidden="true" className="text-slate-300">
          |
        </span>
        <span>{course.credits} หน่วยกิต</span>
      </div>

      <h2 className="mt-1 text-base font-medium text-slate-900">
        {course.name}
      </h2>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold leading-none tracking-tight text-slate-900 tabular-nums">
            {course.score}
          </span>
          <span className="text-sm text-slate-500 tabular-nums">
            / {course.maxScore}
          </span>
        </div>

        <span className="rounded-md border border-slate-200 bg-slate-100 px-3 py-1.5 text-sm font-semibold text-slate-800">
          เกรด {course.grade}
        </span>
      </div>
    </div>
  );
};

export default GradeCard;
