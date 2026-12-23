import { ChartNoAxesCombined, GraduationCap, LogOut, User } from "lucide-react";

const NAV_ITEMS = [
  { id: "grades", label: "คะแนนและเกรด", Icon: ChartNoAxesCombined },
  { id: "profile", label: "ประวัตินักศึกษา", Icon: User },
];

const StudentNav = ({ page = "grades", onNavigate, onLogout }) => {
  return (
    <nav aria-label="เมนูนักศึกษา" className="mb-4">
      <div className="flex flex-wrap items-center justify-between gap-3 md:flex-nowrap md:gap-4">
        <a
          href="#grades"
          onClick={(event) => {
            if (onNavigate) {
              event.preventDefault();
              onNavigate("grades");
            }
          }}
          className="inline-flex items-center gap-2 text-base font-bold text-slate-900"
        >
          <GraduationCap className="h-5 w-5 text-slate-800" />
          <span>NPRU Student</span>
        </a>

        <div className="order-last w-full border-t border-slate-200 pt-3 md:order-none md:w-auto md:flex-1 md:max-w-sm md:border-t-0 md:pt-0">
          <div className="grid grid-cols-2 overflow-hidden rounded-lg border border-slate-300 bg-white">
            {NAV_ITEMS.map((item) => {
              const Icon = item.Icon;
              const isActive = page === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={(event) => {
                    if (onNavigate) {
                      event.preventDefault();
                      onNavigate(item.id);
                    }
                  }}
                  className={`flex min-h-10 items-center justify-center gap-1.5 px-3 text-center text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "bg-slate-800 text-white"
                      : "bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 sm:text-sm"
        >
          <LogOut className="h-4 w-4 text-slate-600" />
          <span>ออกจากระบบ</span>
        </button>
      </div>
    </nav>
  );
};

export default StudentNav;
