import type { AnchorHTMLAttributes, ReactNode } from 'react';

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: 'primary' | 'secondary';
  children: ReactNode;
}

export function ButtonLink({ href, variant = 'primary', className = '', children, ...props }: ButtonLinkProps) {
  const variantClass = variant === 'primary' ? 'button-primary' : 'button-secondary';

  return (
    <a className={`${variantClass} ${className}`.trim()} href={href} {...props}>
      {children}
    </a>
  );
}
