type TableColumn<T extends Record<string, string>> = {
  key: keyof T;
  label: string;
};

type TableCardProps<T extends Record<string, string>> = {
  title: string;
  subtitle: string;
  columns: TableColumn<T>[];
  rows: T[];
};

export function TableCard<T extends Record<string, string>>({
  title,
  subtitle,
  columns,
  rows,
}: TableCardProps<T>) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left dark:border-slate-800">
              {columns.map((column) => (
                <th key={String(column.key)} className="pb-3 pr-4 font-medium text-slate-500 dark:text-slate-400">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={index} className="border-b border-slate-100 dark:border-slate-800">
                {columns.map((column) => (
                  <td key={String(column.key)} className="py-3 pr-4 text-slate-700 dark:text-slate-200">
                    {row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
