import { User } from "lucide-react";
import CourseCard from "./CourseCard";

const CourseList = ({ student, courses = [] }) => {
  return (
    <section className="mt-4" aria-label="รายการรายวิชา">
      {student && (
        <div className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
          <User className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{student.name}</span>
          <span aria-hidden="true" className="text-slate-300">
            |
          </span>
          <span className="tabular-nums">{student.id}</span>
          <span aria-hidden="true" className="text-slate-300">
            |
          </span>
          <span>{student.note}</span>
        </div>
      )}

      <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
        {courses.map((course) => (
          <CourseCard key={course.code} course={course} />
        ))}
      </div>
    </section>
  );
};

export default CourseList;
