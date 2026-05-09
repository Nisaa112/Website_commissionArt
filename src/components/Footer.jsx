export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-10 bg-[#0c0c14]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-500 text-sm">
          © 2026 <span className="text-pink-500 font-semibold">mochi_niiuuu</span>. All rights reserved.
        </p>
        
        <div className="flex gap-6 text-xs text-gray-500">
          <a href="#" className="hover:text-pink-400 transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-pink-400 transition-colors">Privacy Policy</a>
        </div>
      </div>
    </footer>
  )
}