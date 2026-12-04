import FormInput from "@/ui/FormInput";
import TextareaInput from "@/ui/TextareaInput";
import { XIcon } from "@phosphor-icons/react";

export default function PeymentModal({setOpen,data,setdata,loading,addHandler}) {
    return (
      <div className={` fixed z-[999] top-0 right-0 flex justify-center items-center w-full h-full backdrop-brightness-50 text-black overflow-y-auto`}>
                <div className="bg-white w-full md:w-2xl h-fit p-4 rounded-lg flex flex-col gap-y-2.5 relative overflow-y-auto">
                <XIcon className="absolute top-2 right-2 cursor-pointer" onClick={() => setOpen(false)} />
                    <p className="text-lg text-black text-center">افزودن فیش</p>
                    <div className="grid grid-cols-2 gap-x-2">
                      <FormInput placeholder="عنوان" className="w-full border border-neutral-300 rounded-lg p-2 mt-4" data={data} setData={setdata} name={"title"} label={"عنوان فیش"}  />
                    <FormInput placeholder="درصد ترافیک" className="w-full border border-neutral-300 rounded-lg p-2 mt-4" data={data} setData={setdata} name={"traffic_percent"} label={"درصد ترافیک را وارد کنید"}  />
                    </div>
 <FormInput placeholder="مبلغ" className="w-full border border-neutral-300 rounded-lg p-2 mt-4" data={data} setData={setdata} type={"number"} name={"amount"} label={"مبلغ را وارد کنید"}  />
                    <TextareaInput placeholder="توضیحات" className="w-full h-24 mt-4 border border-neutral-300 rounded-lg p-2" data={data} setData={setdata} name={"description"} label={"توضیحات"} type={"text"} />
                <button disabled={loading} onClick={addHandler} className="w-full text-center rounded-lg py-2 bg-blue-600 text-white mt-2  disabled:opacity-50">
                    ثبت فیش
                </button>
                </div>
              </div>
    );
}