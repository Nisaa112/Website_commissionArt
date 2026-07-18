export default function Footer() {
  return (
    <footer className="border-t-2 border-black px-6 py-10 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[#5b5b5b] text-sm font-bold">
          © 2026 <span className="text-[#7298c7] font-black">mochi_niiuuu</span>. All rights reserved.
        </p>
        
        <div className="flex gap-6 text-xs text-[#5b5b5b] font-bold">
          <a href="#tos" className="hover:text-[#7298c7] transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-[#7298c7] transition-colors">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}