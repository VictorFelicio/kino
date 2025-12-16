import { twMerge } from 'tailwind-merge';
import { ClassValue, clsx } from 'clsx';

export function mergeClass(...inptus: ClassValue[]) {
    return twMerge(clsx(inptus));
}
