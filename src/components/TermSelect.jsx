import { ChevronDown } from "lucide-react";

const TermSelect = ({ terms = [], selectedTerm, onChange }) => {
  return (
    <div>
      <label
        htmlFor="term-select"
        className="mb-1.5 block text-xs font-medium text-slate-700"
      >
        ภาคเรียน
      </label>
      <div className="relative">
        <select
          id="term-select"
          value={selectedTerm}
          onChange={(event) => onChange?.(event.target.value)}
          className="custom-select w-full appearance-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 pr-10 text-sm text-slate-900 transition-colors focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
        >
          {terms.map((term) => (
            <option key={term} value={term}>
              {term}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-500"
        />
      </div>
    </div>
  );
};

export default TermSelect;
