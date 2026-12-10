import Link from "next/link";
import { ButtonHTMLAttributes, ReactNode } from "react";
import { buttonClassName, type ButtonSize, type ButtonVariant } from "@/components/ui/buttonStyles";

export type { ButtonSize, ButtonVariant };

function ButtonDecor({
  variant,
  hasIconBadge,
}: {
  variant: ButtonVariant;
  hasIconBadge: boolean;
}) {
  if (variant === "primary") {
    return (
      <span
        aria-hidden="true"
        className={`btn-paw-bg ${hasIconBadge ? "btn-paw-bg--icon" : "btn-paw-bg--plain"}`}
      />
    );
  }
  if (variant === "tertiary") {
    return <span aria-hidden="true" className="btn-paw-pill" />;
  }
  return null;
}

export function Button({
  href,
  children,
  variant = "primary",
  size = "lg",
  pill = false,
  iconBadge,
  className = "",
  disabled = false,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  pill?: boolean;
  iconBadge?: ReactNode;
  className?: string;
  disabled?: boolean;
}) {
  const hasIconBadge = Boolean(iconBadge);
  const classes = buttonClassName({ variant, size, pill, hasIconBadge, className, disabled });
  const content = (
    <>
      <ButtonDecor variant={variant} hasIconBadge={hasIconBadge} />
      <span className="btn-paw-content">
        {children}
        {iconBadge && (
          <span aria-hidden="true" className="btn-paw-icon-slot">
            {iconBadge}
          </span>
        )}
      </span>
    </>
  );

  if (disabled) {
    return (
      <span className={classes} aria-disabled="true">
        {content}
      </span>
    );
  }

  const isExternal = /^https?:\/\//i.test(href);
  if (isExternal) {
    return (
      <a href={href} className={`group ${classes}`.trim()}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={`group ${classes}`.trim()}>
      {content}
    </Link>
  );
}

export function SubmitButton({
  children,
  variant = "primary",
  size = "lg",
  pill = false,
  className = "",
  disabled = false,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  pill?: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className={`group ${buttonClassName({ variant, size, pill, className, disabled })}`.trim()}
      {...props}
    >
      <ButtonDecor variant={variant} hasIconBadge={false} />
      <span className="btn-paw-content">{children}</span>
    </button>
  );
}
