export function HomePage() {
  return (
    <main className="min-h-screen bg-[#F4F1EB] text-[#171717] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white border border-[#DAD6CF] p-8 space-y-4">
        <span className="inline-block bg-[#C5E86C] text-[#171717] text-xs font-semibold uppercase tracking-widest px-2.5 py-1">
          Project init
        </span>
        <h1 className="text-3xl font-bold tracking-tight">MONO</h1>
        <p className="text-sm text-[#77736D]">
          Project initialized with React,
          TypeScript, Tailwind CSS, Redux Toolkit, RTK Query, and React Router.
        </p>
      </div>
    </main>
  )
}
