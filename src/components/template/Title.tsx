import { mergeClass } from '@/utils/mergeClass';

interface TitleProps {
    text: string;
    small?: boolean;
    className?: string;
    aling?: 'center' | 'left' | 'right';
}

export default function Title(props: TitleProps) {
    return (
        <h1
            className={mergeClass(
                `my-5 text-3xl px-0 font-bold w-full
                md:text-4xl xl:text-5xl`,
                { 'font-semibold text-2xl md:text-3xl xl:text-4xl': props.small },
                { [`text-${props.aling}`]: props.aling },
                props.className
            )}
        >
            {props.text}
        </h1>
    );
}
