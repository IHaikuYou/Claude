interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "error" | "info";
  className?: string;
}

const variantClasses = {
  default: "bg-brand-gray-800 text-brand-silver border-brand-gray-600",
  success: "bg-green-900/30 text-green-400 border-green-800",
  warning: "bg-yellow-900/30 text-yellow-400 border-yellow-800",
  error: "bg-red-900/30 text-red-400 border-red-800",
  info: "bg-blue-900/30 text-blue-400 border-blue-800",
};

export default function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span
      className={`
        inline-flex items-center px-2.5 py-0.5 text-xs font-medium
        rounded border ${variantClasses[variant]} ${className}
      `}
    >
      {children}
    </span>
  );
}
