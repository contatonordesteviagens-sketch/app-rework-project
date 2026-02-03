import React from 'react';
import { Skeleton } from "@/components/ui/skeleton";

export const FeedSkeleton = () => {
    return (
        <div className="p-4 md:p-6 space-y-8 animate-pulse w-full max-w-7xl mx-auto">
            {/* Fake Sections */}
            {[1, 2].map((section) => (
                <div key={section} className="space-y-4">
                    {/* Header Skeleton */}
                    <Skeleton className="h-8 w-48 mb-4 rounded-lg bg-secondary" />

                    {/* Grid of Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {[1, 2, 3, 4].map((item) => (
                            <div key={item} className="h-[320px] rounded-xl border border-border bg-card p-5 flex flex-col justify-between">
                                <div className="space-y-3">
                                    <div className="flex justify-between items-start">
                                        <div className="space-y-2">
                                            <Skeleton className="h-4 w-20 rounded-md" />
                                            <Skeleton className="h-6 w-40 rounded-md" />
                                        </div>
                                        <Skeleton className="h-5 w-16 rounded-full" />
                                    </div>
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-3/4" />
                                    <Skeleton className="h-4 w-1/2" />
                                </div>
                                <div className="space-y-3">
                                    <div className="flex justify-between items-end border-t border-border pt-3">
                                        <div className="space-y-1">
                                            <Skeleton className="h-3 w-16" />
                                            <Skeleton className="h-7 w-24" />
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <Skeleton className="h-10 flex-1 rounded-lg" />
                                        <Skeleton className="h-10 flex-1 rounded-lg" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};
