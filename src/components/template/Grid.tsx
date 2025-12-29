import { mergeClass } from '@/utils/mergeClass';

interface GridProps {
    children: React.ReactNode;
    className?: string;
    column?: boolean;
    numCols?: number;
    numRows?: number;
}

export default function Grid(props: GridProps) {
    return (
        <div
            className={mergeClass(
                `grid grid-rows-${props.numRows ?? 1}`,
                {
                    [`grid-cols-${props.numCols}`]: props.column,
                },
                props.className
            )}
        >
            {props.children}
        </div>
    );
}
