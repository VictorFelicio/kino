import { mergeClass } from '@/utils/mergeClass';

interface FlexProps {
    children: React.ReactNode;
    className?: string;
    col?: boolean;
    row?: boolean;
}
export default function Flex(props: FlexProps) {
    return (
        <div
            className={mergeClass(
                'flex justify-center items-center gap-2',
                {
                    'flex-col': props.col,
                    'flex-row': props.row,
                },
                props.className
            )}
        >
            {props.children}
        </div>
    );
}
