import { mergeClass } from '@/utils/mergeClass';

interface WrapProps {
    children: React.ReactNode;
    className?: string;
}

export default function Wrap(props: WrapProps) {
    return <div className={mergeClass('w-full overflow-hidden', props.className)}>{props.children}</div>;
}
