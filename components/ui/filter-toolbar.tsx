type FilterToolbarProps = {
  options: string[];
};

export function FilterToolbar({ options }: FilterToolbarProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-600 transition hover:border-sky-300 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
        >
          {option}
        </button>
      ))}
    </div>
  );
}
