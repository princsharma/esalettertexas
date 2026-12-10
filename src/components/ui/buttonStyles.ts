export type ButtonVariant = "primary" | "secondary" | "tertiary" | "ghost" | "light";
export type ButtonSize = "md" | "lg";

const variantClass: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  tertiary: "btn-tertiary",
  ghost: "btn-ghost",
  light: "btn-light",
};

export function buttonClassName({
  variant = "primary",
  size = "lg",
  pill = false,
  hasIconBadge = false,
  className = "",
  disabled = false,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  pill?: boolean;
  hasIconBadge?: boolean;
  className?: string;
  disabled?: boolean;
}) {
  return [
    "btn",
    size === "md" ? "btn-md" : "",
    pill ? "btn-pill" : "",
    hasIconBadge ? "btn-has-icon" : "",
    variantClass[variant],
    disabled ? "btn-disabled" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");
}
