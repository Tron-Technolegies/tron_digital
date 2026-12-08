export default function ContactCTA() {
  return (
    <section
      id="contact"
      className="w-full bg-[#050505] px-5 py-16 text-white sm:px-10 sm:py-20 lg:px-[6%]"
    >
      <div className="mx-auto max-w-[1400px]">
        {/* Get in Touch */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16 lg:gap-24">
          {/* Contact Information */}
          <div>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Get in touch
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-white/65 sm:text-base">
              Have questions or ready to transform your business with AI automation ?
            </p>

            <div className="mt-9 space-y-6">
              <div>
                <h3 className="text-[11px] font-semibold text-purple-300">Email us</h3>
                <a
                  href="mailto:rizwan@trondigital.ae"
                  className="mt-2 block text-sm text-white/90 no-underline hover:text-purple-300"
                >
                  rizwan@trondigital.ae
                </a>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold text-purple-300">Call us</h3>
                <a
                  href="tel:+971568145866"
                  className="mt-2 block text-sm text-white/90 no-underline hover:text-purple-300"
                >
                  +971 56 814 5866
                </a>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold text-purple-300">Our Location</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/90">
                  Plaza 30, Unit 2B-SF - Delma St - Abu Dhabi
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <form onSubmit={(e) => e.preventDefault()} className="flex flex-col">
              <input
                type="text"
                placeholder="Name"
                required
                className="w-full border-b border-white/15 bg-transparent px-0 py-4 text-sm text-white outline-none transition placeholder:text-white/60 focus:border-purple-300"
              />

              <input
                type="email"
                placeholder="Email"
                required
                className="w-full border-b border-white/15 bg-transparent px-0 py-4 text-sm text-white outline-none transition placeholder:text-white/60 focus:border-purple-300"
              />

              <textarea
                placeholder="Message"
                rows={3}
                required
                className="w-full resize-none border-b border-white/15 bg-transparent px-0 py-4 text-sm text-white outline-none transition placeholder:text-white/60 focus:border-purple-300"
              />

              <button
                type="submit"
                className="mt-3 w-fit rounded-full bg-purple-300 px-9 py-3.5 text-[12px] font-semibold text-black transition hover:bg-purple-200"
              >
                Submit
              </button>
            </form>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-16 border-t border-white/15 sm:mt-20 lg:mt-24" />

        {/* Design Revolution CTA */}
        <div className="flex flex-col items-center py-12 text-center sm:py-16 lg:py-10">
          <h2 className="max-w-[850px] text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
            Become part of the design revolution
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-white/65 sm:text-base">
            Jump on a membership and start requesting designs right away!
          </p>

          <a
            href="#pricing"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-purple-300 px-7 py-3.5 text-[12px] font-semibold text-black no-underline transition hover:bg-purple-200"
          >
            See Pricing
          </a>
        </div>

        {/* Bottom Divider */}
        <div className="border-t border-white/15" />
      </div>
    </section>
  );
}
