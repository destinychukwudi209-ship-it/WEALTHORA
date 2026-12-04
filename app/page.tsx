import Link from "next/link";

const categories = [
  { icon: "📱", title: "Electronics", note: "Phones, accessories and gadgets" },
  { icon: "🏠", title: "Home & Living", note: "Useful items for everyday life" },
  { icon: "👕", title: "Fashion", note: "Clothing and personal style" },
  { icon: "🧴", title: "Beauty & Care", note: "Personal care essentials" },
];

const steps = [
  { number: "01", title: "Explore products", text: "Browse the WEALTHORA marketplace and review product details." },
  { number: "02", title: "Purchase securely", text: "Checkout options and order confirmation will be shown before payment." },
  { number: "03", title: "Keep your purchases", text: "Your account will have a record of products you have purchased." },
  { number: "04", title: "Visit Daily Earn", text: "Eligible members can see approved activities and their exact reward conditions." },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
          <Link href="/" className="flex items-center gap-3" aria-label="WEALTHORA home">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-blue-700 text-2xl font-black text-white">W</span>
            <span>
              <span className="block text-xl font-black tracking-tight text-slate-950">WEALTHORA</span>
              <span className="block text-[10px] font-bold tracking-[.2em] text-blue-700">SHOP • OWN • EARN</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
            <a href="#categories" className="hover:text-blue-700">Categories</a>
            <a href="#how-it-works" className="hover:text-blue-700">How it works</a>
            <a href="#daily-earn" className="hover:text-blue-700">Daily Earn</a>
            <Link href="/help" className="hover:text-blue-700">Help & Support</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/login" className="rounded-xl px-3 py-2 text-sm font-bold text-slate-700 hover:bg-slate-100">Log in</Link>
            <Link href="/register" className="rounded-xl bg-blue-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-blue-800">Create account</Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden bg-[#0b1f48] text-white">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-[1.1fr_.9fr] md:py-24">
          <div>
            <span className="inline-flex rounded-full border border-blue-300/30 bg-blue-400/10 px-4 py-2 text-xs font-bold tracking-[.16em] text-blue-100">A NEW WAY TO SHOP</span>
            <h1 className="mt-6 max-w-2xl text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-6xl">Shop what you love.<br /><span className="text-cyan-300">Own what you buy.</span></h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/85">Discover products, keep a record of what you own, and explore eligible daily activities from one WEALTHORA account.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="rounded-xl bg-white px-6 py-3.5 font-extrabold text-blue-900 hover:bg-blue-50">Get started <span aria-hidden="true">→</span></Link>
              <Link href="/login" className="rounded-xl border border-white/30 px-6 py-3.5 font-bold text-white hover:bg-white/10">Sign in</Link>
            </div>
            <p className="mt-5 text-xs text-blue-200">Your existing WEALTHORA account remains your account.</p>
          </div>
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-[2rem] border border-white/15 bg-white/10 p-4 shadow-2xl backdrop-blur">
              <div className="rounded-[1.5rem] bg-white p-5 text-slate-900">
                <div className="flex items-center justify-between">
                  <div><p className="text-xs font-bold uppercase tracking-widest text-blue-700">Marketplace</p><p className="mt-1 text-xl font-black">Your next find</p></div>
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">WEALTHORA</span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-100 p-5"><div className="text-4xl">📱</div><p className="mt-4 text-sm font-extrabold">Tech & gadgets</p><p className="mt-1 text-xs text-slate-500">Explore the collection</p></div>
                  <div className="rounded-2xl bg-gradient-to-br from-violet-50 to-pink-100 p-5"><div className="text-4xl">👟</div><p className="mt-4 text-sm font-extrabold">Fashion</p><p className="mt-1 text-xs text-slate-500">Find your style</p></div>
                  <div className="rounded-2xl bg-gradient-to-br from-amber-50 to-orange-100 p-5"><div className="text-4xl">🏡</div><p className="mt-4 text-sm font-extrabold">Home essentials</p><p className="mt-1 text-xs text-slate-500">Make life easier</p></div>
                  <div className="rounded-2xl bg-gradient-to-br from-emerald-50 to-teal-100 p-5"><div className="text-4xl">🎁</div><p className="mt-4 text-sm font-extrabold">Daily discoveries</p><p className="mt-1 text-xs text-slate-500">New finds to explore</p></div>
                </div>
                <div className="mt-4 rounded-xl bg-blue-700 p-4 text-white"><p className="text-xs font-semibold text-blue-100">YOUR WEALTHORA ACCOUNT</p><p className="mt-1 font-extrabold">Shopping and account activity, together.</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-5 py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-xs font-extrabold tracking-[.18em] text-blue-700">BROWSE THE MARKETPLACE</p><h2 className="mt-2 text-3xl font-black tracking-tight">Explore categories</h2><p className="mt-2 text-sm text-slate-500">Product listings are being prepared for the new store.</p></div>
          <span className="rounded-full bg-amber-50 px-4 py-2 text-xs font-bold text-amber-800">Store setup in progress</span>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => <div key={category.title} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"><div className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-2xl">{category.icon}</div><h3 className="mt-5 font-extrabold">{category.title}</h3><p className="mt-1 text-sm text-slate-500">{category.note}</p></div>)}
        </div>
      </section>

      <section id="how-it-works" className="border-y border-slate-200 bg-white px-5 py-16">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-extrabold tracking-[.18em] text-blue-700">SIMPLE BY DESIGN</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight">How WEALTHORA will work</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => <div key={step.number} className="rounded-2xl border border-slate-200 p-6"><p className="text-sm font-black text-blue-700">{step.number}</p><h3 className="mt-4 font-extrabold">{step.title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{step.text}</p></div>)}
          </div>
        </div>
      </section>

      <section id="daily-earn" className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-8 rounded-3xl bg-[#eaf2ff] p-7 md:grid-cols-[1fr_auto] md:items-center md:p-10">
          <div><p className="text-xs font-extrabold tracking-[.18em] text-blue-700">DAILY EARN</p><h2 className="mt-2 text-3xl font-black tracking-tight">Approved activities. Clear reward rules.</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">The Daily Earn area will show eligible sponsored activities, task requirements and verified rewards. Cash rewards will only be enabled after an advertising partner explicitly approves the model and funds can be verified.</p></div>
          <Link href="/login" className="inline-flex justify-center rounded-xl bg-blue-700 px-6 py-3.5 text-sm font-extrabold text-white hover:bg-blue-800">Access your account</Link>
        </div>
      </section>

      <footer className="bg-[#0b1f48] px-5 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div><p className="text-xl font-black">WEALTHORA</p><p className="mt-1 text-xs tracking-[.18em] text-blue-200">SHOP • OWN • EARN</p></div>
          <div className="flex flex-wrap gap-5 text-sm font-semibold text-blue-100"><Link href="/login">Log in</Link><Link href="/register">Create account</Link><Link href="/help">Customer service & support</Link></div>
          <p className="text-xs text-blue-200">© {new Date().getFullYear()} WEALTHORA</p>
        </div>
      </footer>
    </main>
  );
}
