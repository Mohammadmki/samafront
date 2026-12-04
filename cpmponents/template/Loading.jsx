export default function Loading() {
    return (
        <div className="fixed inset-0 bg-white z-50 flex items-center justify-center flex-col gap-4">

        <div className="loader " />
        <p className="text-lg font-medium text-neutral-500 ">در حال بارگذاری...</p>
        </div>
            
    );
}