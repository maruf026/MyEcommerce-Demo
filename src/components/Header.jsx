function Header() {
  return (
    <div>
      {/* Contact bar */}
      <div className="w-full h-7 bg-orange-600">
        <h2 className="text-center text-white text-sm">
          আমাদের যে কোন পণ্য অর্ডার করতে কল করুন : +880123456789
        </h2>
      </div>

      {/* === 2nd bar: MOBILE (menu • logo • cart) === */}
      <div className="navbar bg-base-100 shadow-sm lg:hidden">
        <div className="navbar-start">
          {/* Mobile dropdown uses same items as desktop menu */}
          <div className="dropdown">
            <button tabIndex={0} className="btn btn-ghost btn-circle">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" />
              </svg>
            </button>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-50 mt-3 w-52 p-2 shadow"
            >
              <li><a>All Products</a></li>
              <li>
                <a>Categories</a>
                <ul className="p-2">
                  <li><a>Shirt</a></li>
                  <li><a>Pants</a></li>
                </ul>
              </li>
              <li><a>Blogs</a></li>
            </ul>
          </div>
        </div>

        <div className="navbar-center">
          <a className="btn btn-ghost text-3xl text-green-500">MyShop</a>
        </div>

        <div className="navbar-end">
          <button className="btn btn-ghost btn-circle">🛒</button>
        </div>
      </div>

      {/* === 2nd bar: DESKTOP (search • logo • cart) === */}
      <div className="navbar bg-base-100 shadow-sm hidden lg:flex">
        <div className="navbar-start">
          <div className="relative w-80">
  <input
    type="text"
    placeholder="Search products..."
    className="input input-bordered w-full rounded-full pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-green-400"
  />
  <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white hover:bg-green-600 text-black p-2 rounded-full">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M15.5 10.5A5 5 0 1110.5 5a5 5 0 015 5z" />
    </svg>
  </button>
</div>

        </div>
        <div className="navbar-center">
          <a className="btn btn-ghost text-3xl text-green-500">MyShop</a>
        </div>
        <div className="navbar-end">
          <button className="btn btn-ghost btn-circle">🛒</button>
        </div>
      </div>

      {/* === 3rd bar: MOBILE full-width search === */}
     <div className="flex justify-center">
         <div className="flex w-140 my-5  lg:hidden rounded-full border border-gray-300 overflow-hidden focus-within:ring-2 focus-within:ring-green-400">
  <input
    type="text"
    placeholder="Search products..."
    className="flex-1 px-4 py-2 outline-none"
  />
  <button className="bg-green-500 hover:bg-green-600 text-white px-4 flex items-center justify-center">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M21 21l-4.35-4.35M15.5 10.5A5 5 0 1110.5 5a5 5 0 015 5z"
      />
    </svg>
  </button>
</div>

     </div>

      {/* === Menubar: DESKTOP ONLY === */}
      <div className="navbar bg-green-500 shadow-sm hidden lg:flex justify-center">
        <div className="navbar-center ">
          <ul className="menu menu-horizontal px-1 font-bold text-white">
            <li><a>All Products</a></li>
            <li>
              <details>
                <summary>Categories</summary>
                <ul className="p-2 bg-white text-black rounded-box">
                  <li><a>Shirts</a></li>
                  <li><a>Pants</a></li>
                </ul>
              </details>
            </li>
            <li><a>Blogs</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Header;
