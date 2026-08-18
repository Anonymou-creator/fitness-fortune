import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../utils/cn';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}

interface ButtonAsButton
  extends BaseProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> {
  to?: undefined;
  href?: undefined;
}

interface ButtonAsLink extends BaseProps {
  to: string;
  href?: undefined;
  onClick?: () => void;
}

interface ButtonAsAnchor extends BaseProps {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const variantClasses: Record<Variant, string> = {
  primary:
    'bg-accent text-white hover:bg-accent-hover active:scale-[0.98] shadow-[0_0_0_1px_rgba(228,33,45,0.4)]',
  secondary:
    'bg-transparent text-text-primary border border-border-strong hover:border-accent hover:text-accent',
  ghost: 'bg-transparent text-text-secondary hover:text-text-primary',
};

const sizeClasses: Record<Size, string> = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

const base =
  'inline-flex items-center justify-center gap-2 font-heading font-semibold uppercase tracking-wider transition-all duration-200 rounded-sm whitespace-nowrap';

export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', icon, className, children } = props;
  const classes = cn(base, variantClasses[variant], sizeClasses[size], className);

  if ('to' in props && props.to) {
    const { onClick } = props as ButtonAsLink;
    return (
      <Link to={props.to} className={classes} onClick={onClick}>
        {children}
        {icon}
      </Link>
    );
  }

  if ('href' in props && props.href) {
    const { href, target, rel } = props as ButtonAsAnchor;
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {children}
        {icon}
      </a>
    );
  }

  const { variant: _v, size: _s, icon: _i, className: _c, children: _ch, ...rest } = props as ButtonAsButton;
  void _v; void _s; void _i; void _c; void _ch;
  return (
    <button className={classes} {...rest}>
      {children}
      {icon}
    </button>
  );
}
