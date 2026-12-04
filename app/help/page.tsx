import Link from "next/link";

const faqs = [
  {
    question: "How do I access my WEALTHORA account?",
    answer: "Choose Log in and use the email address and password registered to your account. If you originally used Google, choose Continue with Google.",
  },
  {
    question: "I cannot sign in. What should I do?",
    answer: "Check your email address, use the password reset option if needed, and make sure you have a stable internet connection. If the problem continues, contact our support team.",
  },
  {
    question: "Can I contact customer service without an account?",
    answer: "You can read these help articles without signing in. To create a private support ticket and view replies, sign in to your WEALTHORA account first.",
  },
  {
    question: "How do I follow up on a support request?",
    answer: "Open the Support Centre after signing in. Your ticket list shows the status of your requests and the conversation with the support team.",
  },
  {
    question: "What information should I never send to support?",
    answer: "Never share your password, one-time passcode (OTP), card PIN, BVN, NIN, or full payment-card details in a support message.",
  },
];

export default function HelpPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
          <Link href="/" className="text-xl font-black tracking-tight text-[#0b1f48]">WEALTHORA</Link>
          <div className="flex items-center gap-3">
            <Link href="/login" className="rounded-lg px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100">Log in</Link>
            <Link href="/register" className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-800">Create account</Link>
          </div>
        </div>
      </header>

      <section className="bg-[#0b1f48] px-5 py-14 text-white sm:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-extrabold tracking-[.2em] text-blue-200">WEALTHORA CUSTOMER CARE</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-black tracking-tight sm:text-5xl">How can we help you?</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-blue-100">Find answers to common account questions or contact our support team through your secure WEALTHORA account.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/login?next=%2Fsupport" className="rounded-xl bg-white px-5 py-3.5 text-sm font-extrabold text-[#0b1f48] hover:bg-blue-50">Open Support Centre</Link>
            <Link href="/login" className="rounded-xl border border-white/30 px-5 py-3.5 text-sm font-bold text-white hover:bg-white/10">Sign in to your account</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-2xl">🎧</div>
            <h2 className="mt-4 font-extrabold">Customer support</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Create a private ticket and communicate with the WEALTHORA support team.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-2xl">🔐</div>
            <h2 className="mt-4 font-extrabold">Account security</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Keep your sign-in details private. Support will never need your password or OTP.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-2xl">📨</div>
            <h2 className="mt-4 font-extrabold">Track your request</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Return to your Support Centre to see ticket updates and replies.</p>
          </div>
        </div>

        <div className="mt-14">
          <p className="text-xs font-extrabold tracking-[.18em] text-blue-700">HELP CENTRE</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight">Frequently asked questions</h2>
          <div className="mt-7 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white px-6">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-slate-900">
                  {faq.question}
                  <span className="text-xl text-blue-700 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>

        <div className="mt-10 rounded-2xl bg-blue-50 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div>
            <h2 className="text-lg font-extrabold">Still need help?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Sign in to create a support ticket. Your conversation will remain linked to your account.</p>
          </div>
          <Link href="/login?next=%2Fsupport" className="mt-5 inline-flex shrink-0 rounded-xl bg-blue-700 px-5 py-3 text-sm font-extrabold text-white hover:bg-blue-800 sm:mt-0">Contact customer service</Link>
        </div>
      </section>

      <footer className="bg-[#0b1f48] px-5 py-8 text-sm text-blue-100">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <span className="font-bold text-white">WEALTHORA</span>
          <div className="flex gap-5"><Link href="/">Home</Link><Link href="/login">Log in</Link><Link href="/register">Register</Link></div>
          <span>© {new Date().getFullYear()} WEALTHORA</span>
        </div>
      </footer>
    </main>
  );
}
