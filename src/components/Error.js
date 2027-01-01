import { useRouteError} from "react-router-dom";
const Error=(()=>{
    const error=useRouteError();
    console.log(error);
    return (
        <main className="mx-auto max-w-xl px-4 py-20 text-center">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-rose-600">Something went wrong</p>
            <h1 className="mt-3 text-3xl font-extrabold text-slate-900">We couldn’t open this page</h1>
            <p className="mt-3 text-slate-600">Error status: {error.status}</p>
        </main>
    )
})
export default Error;
