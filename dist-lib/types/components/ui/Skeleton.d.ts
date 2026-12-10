import React from "react";
export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
}
export declare const Skeleton: React.FC<SkeletonProps>;
export declare const ListSkeleton: React.FC<{
    count?: number;
}>;
export declare const CardSkeleton: React.FC<{
    count?: number;
}>;
export declare const DetailSkeleton: React.FC;
export default Skeleton;
