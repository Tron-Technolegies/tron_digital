import { useState } from "react";

import illustration from "../assets/co-illustration.png";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Connect your contact form API here.
    console.log("Contact enquiry:", formData);
  };

  return (
    <div className="min-h-screen w-full overflow-hidden bg-[#050505] text-white">
      <main className="px-5 sm:px-10 lg:px-[6%]">
        <div className="mx-auto max-w-[1400px]">
          {/* Main Contact Section */}
          <section className="grid grid-cols-1 gap-12 py-12 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14 lg:py-16">
            {/* Left Content */}
            <div className="flex flex-col justify-between lg:min-h-[465px] lg:border-r lg:border-white/15 lg:pr-12">
              <div>
                <p className="mb-5 text-[12px] font-semibold text-purple-300">Contact us</p>

                <h1 className="text-[54px] font-normal leading-[1.02] tracking-tight sm:text-[68px] lg:text-[78px]">
                  Let's make
                  <br />
                  <span className="text-purple-300">it happen.</span>
                </h1>

                <p className="mt-8 max-w-[400px] text-[15px] leading-relaxed text-white/65 sm:text-base">
                  Tell us what you have in mind. We'll work with you to find the right next step.
                </p>
              </div>

              {/* Illustration */}
              <div className="mt-10 flex items-center justify-start lg:mt-8">
                <img
                  src={illustration}
                  alt=""
                  aria-hidden="true"
                  className="w-full max-w-[390px] object-contain"
                />
              </div>
            </div>

            {/* Right Contact Form */}
            <div>
              <h2 className="mb-8 text-[27px] font-semibold leading-tight sm:text-[32px]">
                Tell us about your project
              </h2>

              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Name and Email */}
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-8">
                  <div>
                    <label className="mb-2 block text-[12px] font-semibold">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className="w-full border-b border-white/20 bg-transparent pb-4 text-[13px] text-white outline-none placeholder:text-white/60 focus:border-purple-300"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-[12px] font-semibold">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      className="w-full border-b border-white/20 bg-transparent pb-4 text-[13px] text-white outline-none placeholder:text-white/60 focus:border-purple-300"
                    />
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label className="mb-2 block text-[12px] font-semibold">Company (optional)</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company"
                    className="w-full border-b border-white/20 bg-transparent pb-4 text-[13px] text-white outline-none placeholder:text-white/60 focus:border-purple-300"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="mb-2 block text-[12px] font-semibold">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="What would you like to create?"
                    rows={3}
                    required
                    className="w-full resize-none border-b border-white/20 bg-transparent pb-4 text-[13px] text-white outline-none placeholder:text-white/60 focus:border-purple-300"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="inline-flex items-center gap-5 rounded-full bg-purple-300 px-8 py-3.5 text-[12px] font-semibold text-black transition hover:bg-purple-200"
                >
                  Send enquiry
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </button>
              </form>
            </div>
          </section>

          {/* Bottom Contact Details */}
          <section className="grid grid-cols-1 gap-7 border-t border-white/20 py-8 sm:grid-cols-2 sm:gap-8 lg:grid-cols-[1fr_1fr_1.2fr] lg:py-7">
            <div>
              <h3 className="mb-2 text-[11px] font-semibold text-purple-300">Email</h3>
              <a
                href="mailto:rizwan@trondigital.ae"
                className="text-[15px] text-white/90 no-underline hover:text-purple-300 sm:text-base"
              >
                rizwan@trondigital.ae
              </a>
            </div>

            <div>
              <h3 className="mb-2 text-[11px] font-semibold text-purple-300">Phone</h3>
              <a
                href="tel:+971568145866"
                className="text-[15px] text-white/90 no-underline hover:text-purple-300 sm:text-base"
              >
                +971 56 814 5866
              </a>
            </div>

            <div>
              <h3 className="mb-2 text-[11px] font-semibold text-purple-300">Visit</h3>
              <p className="text-[15px] leading-relaxed text-white/90 sm:text-base">
                Plaza 30, Unit 2B-SF, Delma St, Abu Dhabi
              </p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
