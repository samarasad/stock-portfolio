import { Menu, Moon, Sun, TrendingUp } from 'lucide-react';

const Navbar = ({ darkMode, toggleDarkMode, toggleSidebar }) => {

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-[#0f1419] shadow-lg border-b border-gray-200 dark:border-gray-900">
      <div className="flex">
        {/* Sidebar Logo Section - Desktop Only */}
        <div className="hidden md:flex w-64 items-center px-6 py-3 bg-gray-900 dark:bg-[#0f1419] border-r border-gray-800 dark:border-gray-900">
          <TrendingUp className="w-8 h-8 text-blue-500" />
          <span className="ml-3 text-xl font-bold text-white">StockMarket</span>
        </div>
        
        {/* Main Navbar Content */}
        <div className="flex-1 px-4 py-3">
          <div className="flex items-center justify-between">
          {/* Left Section */}
          <div className="flex items-center space-x-4">
            <button
              onClick={toggleSidebar}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              <Menu className="w-6 h-6 text-gray-700 dark:text-gray-200" />
            </button>
            {/* Mobile Logo */}
            <div className="md:hidden flex items-center space-x-2">
              <TrendingUp className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <span className="text-lg font-bold text-gray-900 dark:text-white">StockMarket</span>
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 px-3 py-1 rounded-full bg-green-100 dark:bg-green-950">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-green-700 dark:text-green-300">
                Market Open
              </span>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            >
              {darkMode ? (
                <Sun className="w-6 h-6 text-yellow-400" />
              ) : (
                <Moon className="w-6 h-6 text-gray-700" />
              )}
            </button>

         
          </div>
        </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

