import { useForm } from 'react-hook-form';

export default function Settings() {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    console.log('Settings saved:', data);
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#172033]">Settings</h1>
        <p className="text-[#64748B] mt-1">Manage your system preferences.</p>
      </div>

      <div className="max-w-2xl space-y-6">
        <div className="bg-white rounded-xl border border-[#E2E8F0] p-6">
          <h2 className="text-lg font-bold text-[#12004A] mb-4">Company Information</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#172033] mb-1.5">Company Name</label>
              <input {...register('company')} defaultValue="ILPHOTEX LTD" className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#172033] mb-1.5">Email</label>
              <input {...register('email')} defaultValue="info@ilphotex.rw" className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#172033] mb-1.5">Phone</label>
              <input {...register('phone')} defaultValue="+250 788 000 000" className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all" />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#172033] mb-1.5">Address</label>
              <input {...register('address')} defaultValue="Kigali, Rwanda" className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all" />
            </div>
            <button type="submit" className="rounded-lg bg-[#173A9B] px-6 py-3 text-white font-semibold hover:bg-[#173A9B]/90 transition-colors">
              Save Changes
            </button>
          </form>
        </div>

        <div className="bg-white rounded-xl border border-[#E2E8F0] p-6">
          <h2 className="text-lg font-bold text-[#12004A] mb-4">Notification Preferences</h2>
          <div className="space-y-3">
            {['New quotation alerts', 'Customer registration alerts', 'System updates', 'Weekly summary emails'].map((item) => (
              <label key={item} className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" defaultChecked className="rounded border-[#E2E8F0] text-[#0879C9] focus:ring-[#0879C9]" />
                <span className="text-sm text-[#172033]">{item}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
