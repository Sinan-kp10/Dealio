export function AiAssistantSection() {
  const highlights = [
    "AI-powered proposal comparison to help customers evaluate offers",
    "Ask questions and get guidance throughout your Dealio journey",
    "Available for both customers and enterprise managers",
  ];

  return (
    <section id="ai-assistant" className="bg-[var(--bg-canvas)] py-20 sm:py-28">
      <div className="w-full max-w-[var(--container-standard,1440px)] mx-auto px-[clamp(1rem,3.5vw,3.5rem)]">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] gap-12 lg:gap-[clamp(3rem,5vw,6rem)] items-center">
          <div className="w-full max-w-[44rem]">
            <h2 className="text-[clamp(1.875rem,4vw,2.625rem)] font-bold text-[var(--text-headline)] tracking-tight leading-[1.2] m-0">
              Meet Your Dealio AI Assistant
            </h2>

            <p className="mt-6 text-[clamp(1rem,1.5vw,1.125rem)] text-[var(--text-body)] leading-relaxed mb-0">
              Get instant answers and guidance throughout your quotation journey with your intelligent Dealio assistant.
            </p>

            <ul className="mt-8 p-0 list-none flex flex-col gap-3.5 mb-0">
              {highlights.map((item, idx) => (
                <li key={idx} className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] shrink-0" />
                  <span className="text-sm sm:text-base text-[var(--text-body)]">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full max-w-[34rem] mx-auto lg:ml-auto lg:mr-0 flex flex-col-reverse sm:flex-row items-center sm:items-end justify-center gap-5 sm:gap-6">
            <div className="relative bg-white rounded-3xl border-2 border-[#355982]/25 shadow-[0_14px_34px_rgba(53,89,130,0.1)] p-6 sm:p-7 w-full max-w-[22rem]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#355982] m-0 mb-2">
                Dealio AI
              </p>
              <p className="text-sm sm:text-base text-[var(--text-body)] leading-relaxed m-0">
                Hi! I&apos;m your Dealio AI Assistant. Have questions about Dealio? I&apos;m here to guide you through the platform and help you find the answers.
              </p>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="hidden sm:block absolute -right-[17px] top-10 w-5 h-5 text-white drop-shadow-[2px_0_0_rgba(53,89,130,0.22)]"
                fill="currentColor"
              >
                <path d="M0 0 C8 4 14 8 20 10 C12 12 6 15 0 20 Z" />
              </svg>
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="sm:hidden absolute left-1/2 -translate-x-1/2 -top-[17px] w-5 h-5 text-white drop-shadow-[0_-2px_0_rgba(53,89,130,0.22)]"
                fill="currentColor"
              >
                <path d="M0 20 C4 12 8 6 10 0 C12 6 16 12 20 20 Z" />
              </svg>
            </div>

            <div className="shrink-0 flex flex-col items-center">
              <img
                src="/ai-agent-image.webp"
                alt="Dealio AI Assistant"
                className="w-32 h-32 sm:w-36 sm:h-36 lg:w-44 lg:h-44 object-contain drop-shadow-[0_10px_20px_rgba(53,89,130,0.14)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
