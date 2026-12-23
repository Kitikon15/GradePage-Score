import { useEffect, useState } from "react";
import { User } from "lucide-react";
import StudentNav from "./components/StudentNav";
import GradeHeader from "./components/GradeHeader";
import CourseList from "./components/CourseList";
import {
  COURSES_BY_TERM,
  STUDENT_INFO,
  TERMS,
  calculateGradeSummary,
} from "./data/gradesData";

function getPageFromHash() {
  const hash = window.location.hash.replace("#", "").toLowerCase();
  return hash === "profile" ? "profile" : "grades";
}

const App = () => {
  const [page, setPage] = useState(getPageFromHash);
  const [selectedTerm, setSelectedTerm] = useState(TERMS[0]);
  const [logoutNotice, setLogoutNotice] = useState(false);

  useEffect(() => {
    const handleHashChange = () => setPage(getPageFromHash());
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  const handleNavigate = (nextPage) => {
    setPage(nextPage);
    setLogoutNotice(false);
    window.history.replaceState(null, "", `#${nextPage}`);
  };

  const handleLogout = () => {
    setLogoutNotice(true);
  };

  const courses = COURSES_BY_TERM[selectedTerm] ?? [];
  const summary = calculateGradeSummary(courses);

  return (
    <div className="min-h-screen bg-white text-slate-900 sm:bg-slate-50">
      <main className="mx-auto max-w-5xl px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
        <div className="sm:rounded-2xl sm:border sm:border-slate-200 sm:bg-white sm:p-6">
          <StudentNav
            page={page}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
          />

          {logoutNotice && (
            <div
              role="status"
              className="mb-4 flex items-center justify-between rounded-lg border border-slate-300 bg-slate-100 px-3.5 py-2.5 text-xs text-slate-700"
            >
              <span>โหมดตัวอย่าง: ยังไม่ได้เชื่อมต่อระบบออกจากระบบจริง</span>
              <button
                type="button"
                onClick={() => setLogoutNotice(false)}
                className="ml-3 font-semibold text-slate-900 hover:underline"
              >
                ปิด
              </button>
            </div>
          )}

          {page === "grades" ? (
            <>
              <GradeHeader
                university={STUDENT_INFO.university}
                terms={TERMS}
                selectedTerm={selectedTerm}
                onTermChange={setSelectedTerm}
                summary={summary}
              />
              <CourseList student={STUDENT_INFO} courses={courses} />
            </>
          ) : (
            <section className="rounded-xl border border-slate-300 bg-slate-100/80 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700">
                  <User className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">
                    {STUDENT_INFO.university}
                  </p>
                  <h1 className="text-xl font-bold text-slate-900">
                    ประวัตินักศึกษา
                  </h1>
                </div>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-3 border-t border-slate-300 pt-4 text-sm sm:grid-cols-2">
                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <dt className="text-xs text-slate-500">ชื่อ-นามสกุล</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {STUDENT_INFO.name}
                  </dd>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <dt className="text-xs text-slate-500">รหัสนักศึกษา</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                    {STUDENT_INFO.id}
                  </dd>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <dt className="text-xs text-slate-500">คณะ / สาขาวิชา</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {STUDENT_INFO.faculty} · {STUDENT_INFO.major}
                  </dd>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3.5">
                  <dt className="text-xs text-slate-500">หมายเหตุ</dt>
                  <dd className="mt-0.5 font-semibold text-slate-900">
                    {STUDENT_INFO.year} ({STUDENT_INFO.note})
                  </dd>
                </div>
              </dl>
            </section>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
