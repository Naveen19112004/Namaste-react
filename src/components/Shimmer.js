const Shimmer = () => {
    return (
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 xl:grid-cols-4" aria-label="Loading restaurants">
            {[...Array(8)].map((_, index) => (
                <div key={index} className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                    <div className="h-44 animate-pulse rounded-xl bg-slate-200" />
                    <div className="mt-4 h-5 w-3/4 animate-pulse rounded bg-slate-200" />
                    <div className="mt-3 h-4 w-1/2 animate-pulse rounded bg-slate-100" />
                    <div className="mt-5 h-4 w-full animate-pulse rounded bg-slate-100" />
                </div>
            ))}
        </div>
    );
};

export default Shimmer;
