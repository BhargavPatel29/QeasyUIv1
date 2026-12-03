import React from "react";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = "", ...props }) => {
    return (
        <div
            className={`bg-[#e1e9f1] animate-pulse rounded ${className}`}
            {...props}
        />
    );
};

export const ListSkeleton: React.FC<{ count?: number }> = ({ count = 5 }) => {
    return (
        <div className="divide-y divide-[#c3cfda]">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="px-3 py-2.5 bg-white flex items-stretch gap-2.5">
                    <Skeleton className="w-1 rounded-full shrink-0 my-0.5" />
                    <div className="flex-1 min-w-0 flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1 space-y-1.5">
                            <Skeleton className="h-4 w-2/5" />
                            <Skeleton className="h-3 w-1/4" />
                        </div>
                        <div className="shrink-0 flex items-center gap-2">
                            <Skeleton className="h-5 w-16 rounded" />
                            <Skeleton className="w-7 h-7 rounded" />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export const CardSkeleton: React.FC<{ count?: number }> = ({ count = 3 }) => {
    return (
        <div className="space-y-3 p-3">
            {Array.from({ length: count }).map((_, i) => (
                <div key={i} className="p-4 bg-white border border-[#c3cfda] rounded space-y-3">
                    <div className="flex items-center justify-between">
                        <Skeleton className="h-4 w-1/3" />
                        <Skeleton className="h-4 w-16 rounded" />
                    </div>
                    <Skeleton className="h-3 w-full" />
                    <Skeleton className="h-3 w-2/3" />
                </div>
            ))}
        </div>
    );
};

export const DetailSkeleton: React.FC = () => {
    return (
        <div className="p-4 space-y-4 bg-white">
            <div className="flex items-center gap-3 pb-3 border-b border-[#c3cfda]">
                <Skeleton className="w-12 h-12 rounded-full shrink-0" />
                <div className="space-y-2 flex-1">
                    <Skeleton className="h-5 w-1/2" />
                    <Skeleton className="h-3 w-1/3" />
                </div>
            </div>
            <div className="space-y-3 pt-2">
                <Skeleton className="h-4 w-1/4" />
                <Skeleton className="h-10 w-full rounded" />
                <Skeleton className="h-10 w-full rounded" />
                <Skeleton className="h-10 w-full rounded" />
            </div>
        </div>
    );
};

export default Skeleton;
