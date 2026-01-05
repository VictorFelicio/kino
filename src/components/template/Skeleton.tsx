import { mergeClass } from '@/utils/mergeClass';

interface SkeletonProps {
    className: string;
}

export default function Skeleton(props: SkeletonProps) {
    return <div className={mergeClass('bg-red-kino/60 animate-pulse', props.className)}></div>;
}
