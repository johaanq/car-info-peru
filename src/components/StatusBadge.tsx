interface StatusBadgeProps {
  status?: string;
}

function getStatusColor(status?: string): string {
  const normalized = status?.toUpperCase() ?? "";

  if (normalized.includes("VIGENTE") || normalized.includes("ACTIVO")) {
    return "text-green-800";
  }

  if (
    normalized.includes("VENCID") ||
    normalized.includes("INACTIV") ||
    normalized.includes("CANCEL")
  ) {
    return "text-red-800";
  }

  return "text-amber-800";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  if (!status) {
    return <span className="text-sm text-neutral-500">Sin datos</span>;
  }

  return (
    <span className={`text-sm font-medium ${getStatusColor(status)}`}>
      {status}
    </span>
  );
}
