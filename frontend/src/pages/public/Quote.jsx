import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
import { HiCheckCircle } from 'react-icons/hi2';
import { validationRules, canSubmit } from '../../utils/validation';
import { CSRFToken, Honeypot, CharacterCounter } from '../../components/ui/FormSecurity';
import api from '../../utils/api';

const departments = [
  { value: '1', label: 'Education' },
  { value: '2', label: 'ICT Solutions' },
  { value: '3', label: 'Transport' },
  { value: '4', label: 'Business' },
];

function InputField({ label, register, name, rules, error, type = 'text', placeholder }) {
  return (
    <div>
      <label className="block text-sm font-medium text-[#172033] mb-1.5">{label}</label>
      <input {...register(name, rules)} type={type} className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all" placeholder={placeholder} />
      {error && <p className="mt-1 text-sm text-[#DC2626]">{error}</p>}
    </div>
  );
}

function QuoteForm({ register, handleSubmit, errors, onSubmit, isSubmitting, watch }) {
  const message = watch('message') || '';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl border border-[#E2E8F0] p-8 space-y-6">
      <CSRFToken />
      <Honeypot />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <InputField label="Full Name *" register={register} name="name" rules={validationRules.name} error={errors.name?.message} placeholder="Your full name" />
        <InputField label="Email *" register={register} name="email" rules={validationRules.email} error={errors.email?.message} type="email" placeholder="your@email.com" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <InputField label="Phone *" register={register} name="phone" rules={validationRules.phone} error={errors.phone?.message} type="tel" placeholder="0788123456" />
        <InputField label="Company" register={register} name="company" rules={validationRules.company} error={errors.company?.message} placeholder="Company name (optional)" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-[#172033] mb-1.5">Department *</label>
          <select {...register('department', validationRules.department)} className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all bg-white">
            <option value="">Select department</option>
            {departments.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
          </select>
          {errors.department && <p className="mt-1 text-sm text-[#DC2626]">{errors.department.message}</p>}
        </div>
        <InputField label="Service *" register={register} name="service" rules={validationRules.required('Service')} error={errors.service?.message} placeholder="Specific service needed" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <InputField label="Quantity" register={register} name="quantity" type="number" rules={{ min: { value: 1, message: 'Must be at least 1' } }} error={errors.quantity?.message} placeholder="e.g. 150" />
        <InputField label="Location" register={register} name="location" error={errors.location?.message} placeholder="Service location" />
        <InputField label="Budget (optional)" register={register} name="budget" type="number" rules={{ min: { value: 0, message: 'Cannot be negative' } }} error={errors.budget?.message} placeholder="RWF" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <InputField label="Preferred Start Date" register={register} name="preferred_start_date" type="date" error={errors.preferred_start_date?.message} />
        <InputField label="Preferred Completion Date" register={register} name="preferred_completion_date" type="date" error={errors.preferred_completion_date?.message} />
      </div>
      <div>
        <label className="block text-sm font-medium text-[#172033] mb-1.5">Project Description *</label>
        <textarea {...register('message', validationRules.message)} rows={5} className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all resize-none" placeholder="Describe your project requirements..." />
        {errors.message && <p className="mt-1 text-sm text-[#DC2626]">{errors.message.message}</p>}
        <CharacterCounter current={message.length} max={1000} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-medium text-[#172033] mb-1.5">Attachment</label>
          <input {...register('attachment')} type="file" accept=".jpg,.jpeg,.png,.pdf,.doc,.docx" className="w-full rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-sm text-[#172033] file:mr-4 file:rounded-md file:border-0 file:bg-[#E8F2FA] file:px-3 file:py-2 file:font-medium file:text-[#173A9B]" />
          <p className="mt-1 text-xs text-[#64748B]">PDF, Word, JPG or PNG. Maximum 5MB.</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-[#172033] mb-1.5">Additional Notes</label>
          <textarea {...register('additional_notes')} rows={3} className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all resize-none" placeholder="Any extra details, sizes, specifications or deadlines" />
        </div>
      </div>
      <button type="submit" disabled={isSubmitting} className="w-full rounded-lg bg-[#173A9B] py-4 text-white font-semibold text-lg hover:bg-[#173A9B]/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
        {isSubmitting ? 'Submitting...' : 'Submit Request'}
      </button>
      {errors.root?.server && <p className="text-center text-sm text-[#DC2626]">{errors.root.server.message}</p>}
      <p className="text-center text-[#64748B] text-sm">We will respond within 24 hours with a detailed quotation.</p>
    </form>
  );
}

export default function Quote() {
  const location = useLocation();
  const { register, handleSubmit, formState: { errors, isSubmitSuccessful, isSubmitting }, watch, setError } = useForm({
    defaultValues: location.state?.toursTravel || location.state?.eventTransport || location.state?.deliveryService || location.state?.vehicleHire || {},
  });

  const onSubmit = async (data) => {
    // Rate limiting check
    if (!canSubmit('quote-form')) {
      return;
    }
    // Check honeypot
    if (data.website_url) {
      return; // Bot detected
    }
    try {
      const formData = new FormData();
      Object.entries({
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company,
        department_id: data.department,
        service_name: data.service,
        specific_service: data.service,
        message: data.message,
        quantity: data.quantity,
        location: data.location,
        budget: data.budget,
        preferred_start_date: data.preferred_start_date,
        preferred_completion_date: data.preferred_completion_date,
        additional_notes: data.additional_notes,
      }).forEach(([key, value]) => {
        if (value !== undefined && value !== '') formData.append(key, value);
      });
      if (data.attachment?.[0]) formData.append('attachment', data.attachment[0]);
      await api.post('/quotations', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    } catch (error) {
      setError('root.server', {
        message: error.response?.data?.message || 'The server is unavailable. Please start the backend and try again.',
      });
    }
  };

  return (
    <div className="bg-[#F5F7FB] min-h-screen">
      <section className="bg-[#12004A] py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Request a Quote</h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto">Fill out the form below and our team will provide a tailored quotation for your needs.</p>
        </div>
      </section>
      <section className="py-12 px-6">
        <div className="max-w-3xl mx-auto">
          {isSubmitSuccessful ? (
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-12 text-center">
              <HiCheckCircle size={56} className="text-[#16A34A] mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-[#172033] mb-2">Request Submitted!</h2>
              <p className="text-[#64748B]">Our team will review your request and contact you within 24 hours.</p>
            </div>
          ) : (
            <QuoteForm register={register} handleSubmit={handleSubmit} errors={errors} onSubmit={onSubmit} isSubmitting={isSubmitting} watch={watch} />
          )}
        </div>
      </section>
    </div>
  );
}
