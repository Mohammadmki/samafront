import FormInput from "@/ui/FormInput";
import { CheckIcon, XIcon } from "@phosphor-icons/react";

export default function AddSemesterPeyments({setOpen,data,setdata,loading,addHandler}) {
 
    const prepaymentHandler=()=>{
        setdata({...data,has_prepayment:!data.has_prepayment})
    }

    return (
      <div className={` fixed z-[999] top-0 right-0 flex justify-center items-center w-full h-full backdrop-brightness-50 text-black overflow-y-auto`}>
                     <div className="bg-white w-full md:w-2xl h-fit p-4 rounded-lg flex flex-col gap-y-2.5 relative overflow-y-auto">
                     <XIcon className="absolute top-2 right-2 cursor-pointer" onClick={() => setOpen(false)} />
                         <p className="text-lg text-black text-center">افزودن کلی فیش ها</p>
                     
                         <div className="grid md:grid-cols-2 grid-cols-1 gap-y-4 gap-x-2">
                         <FormInput placeholder="درصد ترافیک" className="w-full border border-neutral-300 rounded-lg p-2 mt-4" data={data} setData={setdata} name={"traffic_percent"} label={"درصد ترافیک را وارد کنید"}  />
      <FormInput placeholder="مبلغ" className="w-full border border-neutral-300 rounded-lg p-2 mt-4" data={data} setData={setdata} type={"number"} name={"amount"} label={"مبلغ را وارد کنید"}  />               
                         </div>
                             <div onClick={prepaymentHandler} className="flex flex-row items-center gap-x-2 cursor-pointer w-fit">
                           <p>پیش پرداخت پرداخت شده است ؟</p>
                            <div className={`p-0 rounded-md border   ${data.has_prepayment?'bg-blue-700 border-blue-700 w-fit':"bg-white border-neutral-300 w-5 h-5"}`}>

                           {!!data.has_prepayment&&<CheckIcon className="w-5 h-5 text-blue-600 text-white" /> }
                            </div>
                         </div>
                     <button disabled={loading} onClick={addHandler} className="w-full text-center rounded-lg py-2 bg-blue-600 text-white mt-2  disabled:opacity-50">
                         ثبت فیش
                     </button>
                     </div>
                   </div>
    );
}