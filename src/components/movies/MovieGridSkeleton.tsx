import { Skeleton } from "@/components/ui/skeleton";
import MovieSkeleton from "./MovieSkeleton";

interface MovieGridSkeletonProps {
    count?: number;
}

const MovieGridSkeleton = ({ count = 8 }: MovieGridSkeletonProps) => {
    return (
        <div className="space-y-6">
            <div className="space-y-2">
                <Skeleton className="h-8 w-48" />     
                <Skeleton className="h-4 w-32" />     
            </div>
            
            <div className="flex gap-4 overflow-x-auto"> 
                {Array.from({ length: count }).map((_, index) => (
                    <MovieSkeleton key={index} />
                ))}
            </div>
        </div>
    );
};

export default MovieGridSkeleton;