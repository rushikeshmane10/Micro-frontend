import { Badge } from "flowbite-react";

export default function BadgeT({ icon: Icon, label, value, color = "info" }) {
  return (
    <Badge color={color} className="px-3 py-1 text-sm font-medium rounded-md">
      <div className="flex items-center gap-2">
        {Icon && <Icon className="w-4 h-4" />}
        <span>{label}</span>
        {value !== undefined && <span className="font-bold">{value}</span>}
      </div>
    </Badge>
  );
}
