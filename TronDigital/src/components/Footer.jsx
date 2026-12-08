import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#050505] px-5 text-white sm:px-10 lg:px-[6%]">
      <div className="mx-auto max-w-[1400px] border-t border-white/20">
        {/* Footer Navigation */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-10 sm:grid-cols-4 sm:gap-8 lg:grid-cols-[120px_1fr_1fr_1.3fr] lg:gap-10">
          {/* Logo */}
          <div className="col-span-2 flex items-start sm:col-span-1">
            <img src={logo} alt="TRON Digital" className="w-[60px] object-contain sm:w-[65px]" />
          </div>

          {/* Company */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">Company</h3>
            <ul className="space-y-3 text-[12px] text-white/65">
              <li>
                <a href="#home" className="no-underline transition hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="no-underline transition hover:text-white">
                  About
                </a>
              </li>
              <li>
                <a href="#team" className="no-underline transition hover:text-white">
                  Teams
                </a>
              </li>
              <li>
                <a href="#services" className="no-underline transition hover:text-white">
                  Service
                </a>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-sm font-semibold">Quick Link</h3>
            <ul className="space-y-3 text-[12px] text-white/65">
              <li>
                <a href="#faq" className="no-underline transition hover:text-white">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#insights" className="no-underline transition hover:text-white">
                  Blog
                </a>
              </li>
              <li>
                <a href="#contact" className="no-underline transition hover:text-white">
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 min-w-0 sm:col-span-1">
            <h3 className="mb-4 text-sm font-semibold">Get in touch</h3>
            <div className="space-y-3 break-words text-[12px] leading-relaxed text-white/65">
              <p>
                <a
                  href="mailto:rizwan@trondigital.ae"
                  className="no-underline transition hover:text-white"
                >
                  rizwan@trondigital.ae
                </a>
              </p>
              <p>Plaza 30, Unit 2B-SF - Delma St - Abu Dhabi</p>
              <p>
                <a href="tel:+919744866003" className="no-underline transition hover:text-white">
                  +91 9744866003
                </a>
              </p>
              <p>
                <a href="tel:+971568145866" className="no-underline transition hover:text-white">
                  +971 56 814 5866
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="relative overflow-hidden py-12 sm:py-16">
          <div className="absolute inset-x-0 top-0 border-t border-white/20" />
          {/* Large TRON Background - Left Side */}
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 select-none text-[90px] font-bold leading-none tracking-tighter text-white/[0.055] sm:left-5 sm:text-[160px] md:text-[220px]">
            TRON
          </span>

          {/* Subscribe Content - Center */}
          <div className="relative z-10 mx-auto flex w-full max-w-[430px] flex-col items-center text-center">
            <h3 className="mb-4 text-sm font-semibold">Subscribe</h3>

            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex w-full items-center rounded-full border border-white/20 bg-[#111015] p-1"
            >
              <input
                type="email"
                placeholder="Email address"
                required
                className="min-w-0 flex-1 bg-transparent px-3 py-2 text-center text-[12px] text-white outline-none placeholder:text-white/60 sm:px-5"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-purple-300 text-black transition hover:bg-purple-200"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M7 17 17 7M7 7h10v10" />
                </svg>
              </button>
            </form>

            <p className="mt-5 text-[11px] leading-relaxed text-white/65 sm:text-[12px]">
              Hello, we are Tron Digital. Our goal is to translate the positive effects from
              revolutionising how companies engage with their clients & their team.
            </p>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/20 py-5 text-center text-[10px] text-white/55 sm:flex-row sm:text-left">
          <p>TRON DIGITAL / Terms / Privacy Policy</p>
        </div>
      </div>
    </footer>
  );
}
