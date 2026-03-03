const SkeletonCard = () => {
    return (
        <div className="bg-slate-800 rounded-lg overflow-hidden animate-pulse">
            <div className="w-full h-48 sm:h-64 md:h-[350px] bg-slate-700"></div>
            <div className="p-2 md:p-4 space-y-2">
                <div className="h-3 bg-slate-700 rounded w-3/4"></div>
                <div className="flex justify-between">
                    <div className="h-2 bg-slate-700 rounded w-1/4"></div>
                    <div className="h-4 bg-slate-700 rounded w-8"></div>
                </div>
            </div>
        </div>
    );
};

export default SkeletonCard;
