import { Skeleton } from "@/components/ui/skeleton";

const MovieSkeleton = () => {
    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden w-[180px]">
            <div className="relative aspect-[2/3] w-full">
                <Skeleton className="w-full h-full" />
                <div className="absolute top-2 right-2">
                    <Skeleton className="w-8 h-5 rounded-full" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-30">
                    <Skeleton className="w-20 h-8 rounded-sm" />
                </div>
            </div>
        </div>
    );
};

export default MovieSkeleton;