import { useState } from "react";
import { ChevronDown } from "lucide-react";
import ScoreRow from "./ScoreRow";

const ScoreBreakdown = ({ items = [] }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-t border-slate-200">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between px-4 py-3 text-left text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
      >
        <span>คะแนนแยกส่วน</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="space-y-2.5 border-t border-slate-100 bg-slate-50/70 px-4 py-3">
          {items.map((item) => (
            <ScoreRow
              key={item.label}
              label={item.label}
              score={item.score}
              maxScore={item.maxScore}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ScoreBreakdown;
