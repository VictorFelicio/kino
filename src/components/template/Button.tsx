import { mergeClass } from '@/utils/mergeClass';

interface ButtonProps {
    text: string;
    icon?: React.JSX.Element;
    className?: string;
}

export default function Button(props: ButtonProps) {
    return (
        <button
            className={mergeClass(
                `
                flex gap-1 items-center justify-center
                px-3 py-2 font-semibold rounded-lg
                hover:brightness-75 hover:transition-all
                bg-red-kino
            `,
                props.className
            )}
        >
            {props.text}
            {props.icon}
        </button>
    );
}
