type SearchBarProps = {
  placeholder: string;
  label?: string;
};

export function SearchBar({ placeholder, label = "Search" }: SearchBarProps) {
  return (
    <div className="flex w-full max-w-md items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-500 transition-colors focus-within:border-sky-400 focus-within:ring-4 focus-within:ring-sky-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:focus-within:ring-sky-950/70">
      <label htmlFor="global-search" className="sr-only">
        {label}
      </label>
      <span aria-hidden="true" className="text-base text-slate-400">
        ⌕
      </span>
      <input
        id="global-search"
        type="search"
        enterKeyHint="search"
        className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500"
        placeholder={placeholder}
        aria-label={label}
      />
    </div>
  );
}
