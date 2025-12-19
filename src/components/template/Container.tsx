import { mergeClass } from '@/utils/mergeClass';

interface ContainerProps {
    children: React.ReactNode;
    className?: string;
    bigPadding?: boolean;
}

export default function Container(props: ContainerProps) {
    return (
        <div
            className={mergeClass('w-full max-w-screen-xl mx-auto p-4', { 'py-20': props.bigPadding }, props.className)}
        >
            {props.children}
        </div>
    );
}
