import { mergeClass } from '@/utils/mergeClass';

interface DescriptionProps {
    text: string;
    className?: string;
}

export default function Description(props: DescriptionProps) {
    return (
        <p
            className={mergeClass(
                `
            mt-2 text-zinc-400 tracking-wide leading-relaxed text-sm text-justify
            lg:text-md
        `,
                props.className
            )}
        >
            {props.text}
        </p>
    );
}
