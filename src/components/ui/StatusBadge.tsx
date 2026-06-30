interface Props {
  status: "Completed" | "Incomplete" | "Missing";
}

export default function StatusBadge({ status }: Props) {
  const styles = {
    Completed:
      "bg-green-100 text-green-700",
    Incomplete:
      "bg-yellow-100 text-yellow-700",
    Missing:
      "bg-pink-100 text-pink-600",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold uppercase ${styles[status]}`}
    >
      {status}
    </span>
  );
}