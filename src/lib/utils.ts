import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

/**
 * An image `sizes` entry for screens of 1600px and wider. There the root font size grows with the screen (see `html` in globals.css),
 * so a box that is `rem` wide grows too. It is cut generously (the page also gets wider, see `.wrap`), so a column never ends up larger than the picture asked for. Put it ahead of the fixed desktop width: `${wide(25)}, 400px`.
 */
export const wide = (rem: number) => `(min-width: 1600px) calc(${rem * 0.65}vw + ${rem * 10}px)`;
