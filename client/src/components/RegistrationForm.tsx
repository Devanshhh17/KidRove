import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import confetti from 'canvas-confetti';
import { Send, Loader2, Sparkles, CheckCircle2, AlertCircle, Phone, Mail, User } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(1, 'Name is required').trim(),
  email: z.string().email('Please enter a valid email address').trim().toLowerCase(),
  phone: z.string().regex(/^\d{10}$/, 'Phone number must be exactly 10 digits')
});

type FormData = z.infer<typeof formSchema>;

export const RegistrationForm: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: ''
    }
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    setServerError(null);
    setSuccessMsg(null);

    const API_URL = 'http://localhost:5000/api/enquiry';

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Something went wrong. Please try again.');
      }

      setSuccessMsg(result.message || 'Registration request received successfully!');
      
      // Apple metallic success confetti (White, Silver, Slate colors)
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#FFFFFF', '#CCCCCC', '#8E8E93', '#1D1D1F']
      });

      reset();
    } catch (err: any) {
      console.error('Submission error:', err);
      setServerError(err.message || 'Could not connect to the registration server.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="enroll" className="py-28 bg-transparent relative overflow-hidden">
      
      {/* Background Dots Overlay */}
      <div className="absolute inset-0 dots-overlay opacity-5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/[0.01] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Copy details */}
          <div className="lg:col-span-5 flex flex-col justify-between p-8 rounded-2xl glass-panel relative overflow-hidden border border-white/10">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/[0.01] rounded-full blur-xl pointer-events-none" />
            
            <div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 w-fit mb-8">
                <Sparkles className="w-3.5 h-3.5 text-zinc-300" />
                <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider">Join The Camp</span>
              </div>

              <h2 className="text-3xl font-extrabold text-white leading-tight mb-5">
                Begin Your <br />
                <span className="gradient-text-green-lime">AI Journey</span> Today
              </h2>

              <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-light">
                Submit this quick enquiry form. Our academic advisor will call you within 24 hours to coordinate batch timings, session details, and complete your registration.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/[0.03] flex items-center justify-center border border-white/10">
                  <User className="w-4 h-4 text-zinc-300 stroke-[1.5]" />
                </div>
                <div>
                  <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Onboarding</p>
                  <p className="text-xs font-semibold text-white">One-on-one counselor support</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/[0.03] flex items-center justify-center border border-white/10">
                  <Phone className="w-4 h-4 text-zinc-300 stroke-[1.5]" />
                </div>
                <div>
                  <p className="text-[9px] text-zinc-500 font-bold uppercase tracking-wider">Call Support</p>
                  <p className="text-xs font-semibold text-white">+91 98765 43210</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Registration Form */}
          <div className="lg:col-span-7 p-8 md:p-10 rounded-2xl glass-panel relative border border-white/10">
            <div className="absolute top-0 right-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            
            <h3 className="text-lg font-bold text-white mb-6">Registration Enquiry</h3>

            {/* Success Banner */}
            {successMsg && (
              <div className="mb-6 p-4 rounded-xl bg-white/[0.03] border border-white/10 flex gap-3 items-start animate-fadeIn">
                <CheckCircle2 className="w-5 h-5 text-white shrink-0 mt-0.5 stroke-[1.5]" />
                <div>
                  <h4 className="font-bold text-white text-sm">Success</h4>
                  <p className="text-xs text-zinc-400 mt-1 font-light">{successMsg}</p>
                </div>
              </div>
            )}

            {/* Error Banner */}
            {serverError && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/[0.05] border border-red-500/20 flex gap-3 items-start animate-fadeIn">
                <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5 stroke-[1.5]" />
                <div>
                  <h4 className="font-bold text-red-400 text-sm">Submission Error</h4>
                  <p className="text-xs text-zinc-400 mt-1 font-light">{serverError}</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              
              {/* Name field */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                  Student/Parent Name
                </label>
                <div className="relative">
                  <input
                    id="name"
                    type="text"
                    placeholder="Enter full name"
                    {...register('name')}
                    disabled={loading}
                    className={`w-full px-4 py-3 pl-11 input-neon text-sm ${
                      errors.name ? 'border-red-500/40 focus:border-red-500 focus:shadow-none' : ''
                    }`}
                  />
                  <User className="absolute left-4 top-3.5 w-4 h-4 text-zinc-500 stroke-[1.5]" />
                </div>
                {errors.name && (
                  <span className="text-xs text-red-400 font-medium mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.name.message}
                  </span>
                )}
              </div>

              {/* Email field */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    {...register('email')}
                    disabled={loading}
                    className={`w-full px-4 py-3 pl-11 input-neon text-sm ${
                      errors.email ? 'border-red-500/40 focus:border-red-500 focus:shadow-none' : ''
                    }`}
                  />
                  <Mail className="absolute left-4 top-3.5 w-4 h-4 text-zinc-500 stroke-[1.5]" />
                </div>
                {errors.email && (
                  <span className="text-xs text-red-400 font-medium mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.email.message}
                  </span>
                )}
              </div>

              {/* Phone field */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
                  Phone Number
                </label>
                <div className="relative">
                  <input
                    id="phone"
                    type="tel"
                    placeholder="10-digit mobile number"
                    {...register('phone')}
                    disabled={loading}
                    className={`w-full px-4 py-3 pl-11 input-neon text-sm ${
                      errors.phone ? 'border-red-500/40 focus:border-red-500 focus:shadow-none' : ''
                    }`}
                  />
                  <Phone className="absolute left-4 top-3.5 w-4 h-4 text-zinc-500 stroke-[1.5]" />
                </div>
                {errors.phone && (
                  <span className="text-xs text-red-400 font-medium mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.phone.message}
                  </span>
                )}
              </div>

              {/* Submit button - Solid White pill */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-3 py-3 rounded-full bg-white text-black font-semibold tracking-wide text-xs hover:bg-zinc-200 active:scale-[0.98] transition-all disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2 cursor-pointer shadow-apple-button"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin stroke-[2.5]" />
                    Sending Request...
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5 stroke-[2.5]" />
                    Submit Registration
                  </>
                )}
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
};

export default RegistrationForm;
