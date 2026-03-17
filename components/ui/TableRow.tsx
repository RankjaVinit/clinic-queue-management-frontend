import { HTMLAttributes } from "react";

export default function TableRow({
  className = "",
  ...props
}: HTMLAttributes<HTMLTableRowElement>) {
  return (
    <tr
      {...props}
      className={`border-b border-gray-50 transition hover:bg-gray-50 ${className}`}
    />
  );
}
