import type { ReactNode } from "react";

interface DataRowProps {
  label: string;
  value?: string | null;
}

export function DataRow({ label, value }: DataRowProps) {
  return (
    <tr className="border-b border-neutral-200 last:border-0">
      <th
        scope="row"
        className="w-[40%] py-2.5 pr-4 text-left text-sm font-normal text-neutral-600"
      >
        {label}
      </th>
      <td className="py-2.5 text-sm text-neutral-900 break-words">
        {value || "—"}
      </td>
    </tr>
  );
}

interface DataSectionProps {
  title: string;
  children: ReactNode;
}

export function DataSection({ title, children }: DataSectionProps) {
  return (
    <section>
      <h3 className="border-b border-neutral-900 pb-1 text-sm font-semibold text-neutral-900">
        {title}
      </h3>
      <table className="mt-2 w-full border-collapse">{children}</table>
    </section>
  );
}
