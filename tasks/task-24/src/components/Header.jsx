
import { Moon, Play, Search, Sun } from 'lucide-react'

function Header({ Dark, SetDark }) {
  return (
    <header className={`sticky top-0 z-50 flex justify-between items-center h-20 px-6 md:px-12 lg:px-20 border-b backdrop-blur-xl transition-all duration-300 ${
      Dark
        ? 'bg-[#0c0c22]/90 border-white/10'
        : 'bg-white/90 border-gray-200'
    }`}>
      <div className="flex items-center gap-2 cursor-pointer group">
        <div className="bg-purple-600 p-2 rounded-xl group-hover:scale-110 transition duration-300 shadow-lg shadow-purple-600/20">
          <Play size={25} strokeWidth={3} className="text-white fill-white" />
        </div>

        <h1 className={`text-2xl font-extrabold tracking-tight ${
          Dark ? 'text-white' : 'text-gray-900'
        }`}>
          Reels<span className="text-purple-500">Pro</span>
        </h1>
      </div>
      <div className="hidden sm:flex items-center relative w-[250px] md:w-[350px]">
        <Search
          size={19}
          className={`absolute left-4 ${
            Dark ? 'text-gray-400' : 'text-gray-500'
          }`}
        />

        <input
          type="search"
          name="searchVideo"
          placeholder="Search videos..."
          className={`w-full h-11 pl-11 pr-4 rounded-2xl border outline-none transition-all duration-300 focus:ring-2 focus:ring-purple-500/50 ${
            Dark
              ? 'bg-[#15153e] border-white/10 text-white placeholder-gray-500'
              : 'bg-gray-100 border-gray-200 text-gray-900 placeholder-gray-400'
          }`}
        />
      </div>
      <button
        onClick={() => SetDark(!Dark)}
        className={`p-3 rounded-xl transition-all duration-300 hover:scale-110 ${
          Dark
            ? 'bg-white/10 text-yellow-400 hover:bg-white/20'
            : 'bg-gray-100 text-purple-600 hover:bg-purple-100'
        }`}
        aria-label="Toggle theme"
      >
        {Dark
          ? <Sun size={22} />
          : <Moon size={22} />
        }
      </button>

    </header>
  )
}

export default Header
