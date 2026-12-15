import Link from 'next/link';
import { cva, type VariantProps } from 'class-variance-authority';
import { ArrowUpRight } from 'lucide-react';
import type { ComponentProps } from 'react';
import { Roll } from '../type';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition duration-300 disabled:opacity-60 max-[22rem]:max-w-full max-[22rem]:whitespace-normal max-[22rem]:text-center',
  {
    variants: {
      variant: {
        primary: 'solid bg-gradient-to-r from-brand to-plum text-white hover:shadow-[0_14px_40px_-10px_rgba(214,36,95,.85)]',
        light: 'solid bg-white text-ink hover:bg-ember',
        outline: 'border border-current/30 hover:bg-current/10',
        dark: 'solid bg-ink text-white hover:bg-brand',
      },
      size: { md: 'min-h-11 px-5 text-sm', lg: 'min-h-14 px-7 text-base' },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

type Style = VariantProps<typeof buttonVariants>;

export function Button({ variant, size, className, ...props }: ComponentProps<'button'> & Style) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export function ButtonLink({ href, variant, size, className, children, arrow, ...props }: ComponentProps<typeof Link> & Style & { arrow?: boolean }) {
  const external = typeof href === 'string' && href.startsWith('http');
  // A plain text label rolls its letters on hover; the link then carries the text as its name.
  const text = typeof children === 'string' ? children : null;
  return (
    <Link href={href} aria-label={text ?? undefined} className={cn(buttonVariants({ variant, size }), className)} {...(external ? { target: '_blank', rel: 'noopener' } : {})} {...props}>
      {text ? <Roll text={text} /> : children}
      {arrow && <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:rotate-45" />}
    </Link>
  );
}
