import React from "react";
import { LogOut, ChartNoAxesCombined, User, Grab } from "lucide-react";

const StudentNav = ({ page = "grade" }) => {
  const link = [
    ["grade", "คะแนนและเกรด"],
    ["profile", "ประวัตินักศึกษา"],
  ];
  return (
    <nav
      aria-label="เมนูนักศึกษา"
      className="mb-4 flex flex-wrap items-center justify-center gap-2 md:flex-nowrap"
    >
      <span className="text-lg font-bold text-teal-900">NPRU Student</span>
      <div className="order-last grid w-full grid-cols-2 gap-1 rounded-1xl bg-slate-200 p-1 md:order-none md:w-auto">
        {link.map(([id, text]) => (
          <a
            key={id}
            href={"#" + id}
            aria-current={page === id ? "page" : undefined}
            className="grid min-h-11 place-items-center rounded-lg px-1 text-center text-sm font-bold text-slate-600 aria-[current=page]:bg-white aria-[current=page]:text-teal-900 aria-[current=page]:shadow-sm md:px-6"
          >
            {text}
          </a>
        ))}
      </div>
      <button className="min-h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm font-bold text-teal-900 hover:bg-teal-50">
        <LogOut />
        ออกจากระบบ
      </button>
    </nav>
  );
};

export default StudentNav;