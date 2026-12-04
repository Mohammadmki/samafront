'use client'

import { api } from "@/config/api";
import DateSelect from "@/ui/DateSelect";
import FormInput from "@/ui/FormInput";
import Input from "@/ui/Input";
import TextareaInput from "@/ui/TextareaInput";
import { ClientError } from "@/utils/ClientrrorHandler";
import { XIcon } from "@phosphor-icons/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import toast from "react-hot-toast";
import PeymentModal from "./PeymentModal";
import AddSemesterPeyments from "./AddSemesterPeyments";

export default function Addpeyment({student_id}) {

    const [open, setOpen] = useState(false);
 const [openSemester, setOpenSemester] = useState(false);
    const [loading,setLoading]=useState(false)
    const [error,setError]=useState(null)
    const [data,setdata]=useState({
        title:"",
        student_id:student_id,
        amount:"",
        description:"",
        traffic_percent:"",
        has_prepayment:true
    })


    const addHandler=async()=>{
        setLoading(true)
        const res=await api.post('/peyment/add',{...data}).catch((err)=>ClientError(err,setError)).finally(()=>setLoading(false))

        if(res.status==200){
            toast.success("فیش اضافه شد")
            window.location.reload()
            setOpen(false)
        }
    }
        const addSemesterHandler=async()=>{
        setLoading(true)
        const res=await api.post('/peyment/add-semester',{...data}).catch((err)=>ClientError(err,setError)).finally(()=>setLoading(false))

        if(res.status==200){
            toast.success("فیش ها اضافه شدند")
            window.location.reload()
            setOpen(false)
        }
    }



    return (
        <>
        <div className="flex flex-row gap-x-3 items-center justify-center">
               <button onClick={()=>setOpen(true)} className="text-white bg-blue-600  sm:px-2 max-sm:text-sm px-1 py-1 w-fit  text-center  sm:py-2 rounded-lg ">
                افزودن فیش جدید
              </button>
              <button onClick={()=>setOpenSemester(true)} className="text-white bg-blue-600  sm:px-2 max-sm:text-sm px-1 py-1 w-fit  text-center  sm:py-2 rounded-lg">
                افزودن کل فیش ها
              </button>

        </div>
           {open&&<PeymentModal  addHandler={addHandler} loading={loading} data={data} setOpen={setOpen} setdata={setdata} />}
        {openSemester&&<AddSemesterPeyments  addHandler={addSemesterHandler} loading={loading} data={data} setOpen={setOpenSemester} setdata={setdata} />}
        </>
    );
}