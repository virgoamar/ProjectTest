 function Header() {
  return (
    <header className="w-full">
      {/* Navigation Bar */}  
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0">
              <img
                className="h-15 w-auto object-contain py-1"
                src="/Employee Stock Option logo.jpg"
                alt="Logo"
              />
            </div>
            <div className="ml-10 flex items-center space-x-4">
               <span>User :Amarjit Singh</span>
                  <span>Role :Admin</span>
            </div>
            {/* <div className="hidden md:block">
              <div className="ml-10 flex items-center space-x-4">
                <a href="#" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Home</a>
                <a href="#" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">About</a>
                <a href="#" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Services</a>
                <a href="#" className="text-gray-700 hover:text-gray-900 px-3 py-2 rounded-md text-sm font-medium">Contact</a>
              </div>
            </div> */}
          </div>
        </div>
      </nav>

     
    </header>
  );
}
export default Header;