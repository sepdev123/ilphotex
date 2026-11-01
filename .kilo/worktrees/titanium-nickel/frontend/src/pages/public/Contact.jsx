import { useForm } from 'react-hook-form';
import { HiEnvelope, HiPhone, HiMapPin, HiCheckCircle } from 'react-icons/hi2';
import { validationRules } from '../../utils/validation';

function ContactInfo() {
  return (
    <div>
      <h2 className="text-2xl font-bold text-[#12004A] mb-6">Get In Touch</h2>
      <div className="space-y-5">
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-[#0879C9] text-white grid place-items-center shrink-0">
            <HiMapPin size={22} />
          </div>
          <div>
            <p className="text-[#172033] font-medium">Location</p>
            <p className="text-[#64748B]">Kigali, Rwanda</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-[#0879C9] text-white grid place-items-center shrink-0">
            <HiPhone size={22} />
          </div>
          <div>
            <p className="text-[#172033] font-medium">Phone</p>
            <p className="text-[#64748B]">+250 788 000 000</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-[#0879C9] text-white grid place-items-center shrink-0">
            <HiEnvelope size={22} />
          </div>
          <div>
            <p className="text-[#172033] font-medium">Email</p>
            <p className="text-[#64748B]">info@ilphotex.rw</p>
          </div>
        </div>
      </div>
      <div className="mt-8 p-6 bg-white rounded-xl border border-[#E2E8F0]">
        <h3 className="font-bold text-[#12004A] mb-2">Business Hours</h3>
        <p className="text-[#64748B] text-sm">Monday – Friday: 8:00 AM – 6:00 PM</p>
        <p className="text-[#64748B] text-sm">Saturday: 9:00 AM – 1:00 PM</p>
        <p className="text-[#64748B] text-sm">Sunday: Closed</p>
      </div>
    </div>
  );
}

function ContactForm({ register, handleSubmit, errors, isSubmitSuccessful, onSubmit }) {
  return (
    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-8">
      {isSubmitSuccessful ? (
        <div className="text-center py-12">
          <HiCheckCircle size={48} className="text-[#16A34A] mx-auto mb-4" />
          <h3 className="text-xl font-bold text-[#172033] mb-2">Message Sent!</h3>
          <p className="text-[#64748B]">We will get back to you shortly.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <h2 className="text-xl font-bold text-[#12004A] mb-2">Send a Message</h2>
          <div>
            <label className="block text-sm font-medium text-[#172033] mb-1.5">Full Name</label>
            <input {...register('name', validationRules.name)} className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all" placeholder="Your full name" />
            {errors.name && <p className="mt-1 text-sm text-[#DC2626]">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[#172033] mb-1.5">Email</label>
            <input {...register('email', validationRules.email)} type="email" className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all" placeholder="your@email.com" />
            {errors.email && <p className="mt-1 text-sm text-[#DC2626]">{errors.email.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[#172033] mb-1.5">Phone</label>
            <input {...register('phone', validationRules.phone)} className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all" placeholder="0788123456" />
            {errors.phone && <p className="mt-1 text-sm text-[#DC2626]">{errors.phone.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-[#172033] mb-1.5">Message</label>
            <textarea {...register('message', validationRules.message)} rows={4} className="w-full rounded-lg border border-[#E2E8F0] px-4 py-3 text-[#172033] focus:ring-2 focus:ring-[#0879C9] focus:border-[#0879C9] outline-none transition-all resize-none" placeholder="How can we help you?" />
            {errors.message && <p className="mt-1 text-sm text-[#DC2626]">{errors.message.message}</p>}
          </div>
          <button type="submit" className="w-full rounded-lg bg-[#173A9B] py-3.5 text-white font-semibold hover:bg-[#173A9B]/90 transition-colors">
            Send Message
          </button>
        </form>
      )}
    </div>
  );
}

export default function Contact() {
  const { register, handleSubmit, formState: { errors, isSubmitSuccessful }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Contact form:', data);
    setTimeout(() => reset(), 3000);
  };

  return (
    <div className="bg-[#F5F7FB]">
      <section className="bg-[#12004A] py-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-slate-200 text-lg max-w-2xl mx-auto">Get in touch with our team. We are here to help you.</p>
        </div>
      </section>
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          <ContactInfo />
          <ContactForm register={register} handleSubmit={handleSubmit} errors={errors} isSubmitSuccessful={isSubmitSuccessful} onSubmit={onSubmit} />
        </div>
      </section>
    </div>
  );
}
