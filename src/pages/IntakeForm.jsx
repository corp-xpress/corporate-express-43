import React,{useState} from 'react'
export default function IntakeForm(){
  const [done,setDone]=useState(false)
  async function submit(e){
    e.preventDefault()
    const form=new FormData(e.target)
    await fetch('/api/send-intake',{method:'POST',body:form})
    setDone(true)
  }
  if(done){
    return <div className="max-w-xl mx-auto px-6 py-12">
      <h1 className="text-2xl font-bold">Thanks!</h1>
      <p className="mt-2">We received your intake. You can proceed to <a href="/ein" className="text-blue-600 underline">request your free EIN</a>.</p>
      <div className="mt-4 p-3 bg-yellow-50 border rounded text-sm">
        <strong>DBA notice:</strong> Our DBA service fee is $50. County fees are separate and will be charged at the time of filing (estimated between $25–$50, varies by county).
      </div>
    </div>
  }
  return <div className="max-w-xl mx-auto px-6 py-12">
    <h1 className="text-2xl font-bold">Business Intake</h1>
    <form onSubmit={submit} className="mt-6 grid gap-3">
      <label className="block"><span className="text-sm">Preferred Business Name</span><input required name="name1" className="w-full border rounded p-2"/></label>
      <label className="block"><span className="text-sm">Alternate Business Name</span><input required name="name2" className="w-full border rounded p-2"/></label>
      <label className="block"><span className="text-sm">Entity Type</span>
        <select name="entity" className="w-full border rounded p-2">
          <option>LLC</option><option>C‑Corp</option><option>S‑Corp</option><option>DBA</option>
        </select></label>
      <label className="block"><span className="text-sm">State</span><input required name="state" className="w-full border rounded p-2"/></label>
      <label className="block"><span className="text-sm">Contact Email</span><input required type="email" name="email" className="w-full border rounded p-2"/></label>
      <button className="bg-brand-teal text-brand-navy font-semibold px-6 py-3 rounded-xl">Submit Intake</button>
    </form>
  </div>
}