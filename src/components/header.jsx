import React from 'react';

const Header = () => {
  return (
    <header className='absolute w-full z-50 transition-all duration-300'>
      <div className='max-w-7xl mx-auto px-8 py-6'>
        {/* Glassmorphic container */}
        <div className='backdrop-blur-xl bg-white/40 border border-white/60 rounded-2xl shadow-2xl shadow-black/5'>
          <div className='px-8 py-4 flex items-center justify-between'>
            {/* Logo Section */}
            <div className='flex items-center gap-3'>
              <div className='w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-900 rounded-xl flex items-center justify-center shadow-lg'>
                <span className='text-white font-bold text-xl'>T</span>
              </div>
              <p className='text-slate-900 font-bold text-xl tracking-tight'>
                TSV Library
              </p>
            </div>

            {/* Navigation Links - NOW VISIBLE */}
            <nav className='flex items-center gap-10'>
              {['Store', 'Category', 'Support Us'].map((item) => (
                <a 
                  key={item} 
                  href="#"
                  className='text-slate-800 hover:text-slate-950 font-medium text-sm transition-all duration-300 hover:scale-105 relative group'
                >
                  {item}
                  <span className='absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-slate-700 to-slate-900 group-hover:w-full transition-all duration-300'></span>
                </a>
              ))}
            </nav>

            {/* Auth Buttons */}
            <div className='flex items-center gap-4'>
              <button className='text-slate-800 hover:text-slate-950 font-semibold text-sm transition-all duration-300 hover:scale-105 px-4 py-2'>
                Sign Up
              </button>
              <button className='bg-gradient-to-r from-slate-800 to-slate-950 hover:from-slate-700 hover:to-slate-900 text-white px-7 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 hover:scale-105 hover:shadow-xl shadow-lg'>
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;