"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggler from "./ThemeToggler";
import menuData from "./menuData";
import { useTheme } from "next-themes";

const Header = () => {

   const [mounted, setMounted] = useState(false);
   const { theme } = useTheme();
        
     
        
  // Navbar toggle
  const [navbarOpen, setNavbarOpen] = useState(false);
  const navbarToggleHandler = () => {
    setNavbarOpen(!navbarOpen);
  };

  // Sticky Navbar
  const [sticky, setSticky] = useState(false);
  const handleStickyNavbar = () => {
    if (window.scrollY >= 80) {
      setSticky(true);
    } else {
      setSticky(false);
    }
  };
  useEffect(() => {
    window.addEventListener("scroll", handleStickyNavbar);
  });

  // submenu handler
  const [openIndex, setOpenIndex] = useState(-1);
  const handleSubmenu = (index) => {
    if (openIndex === index) {
      setOpenIndex(-1);
    } else {
      setOpenIndex(index);
    }
  };

  const usePathName = usePathname();

   // Ensure theme is known before rendering UI
        useEffect(() => {
          setMounted(true);
        }, []);
      
   if (!mounted) {
    return (
       <header className="header top-0 left-0 z-40 flex w-full items-center relative bg-gray-100 dark:bg-gray-800 animate-pulse h-[120px]">
      <div className="container">
        <div className="relative -mx-4 flex items-center justify-between h-[120px]">
          {/* Logo skeleton */}
          <div className="max-w-full px-4 xl:mr-12">
            <div className="h-[80px] w-[200px] bg-gray-300 dark:bg-gray-700 rounded"></div>
          </div>

          {/* Nav + Controls skeleton */}
          <div className="flex w-full items-center justify-end px-4">
            <nav className="hidden lg:flex lg:items-center lg:space-x-8">
              <div className="h-5 w-16 bg-gray-300 dark:bg-gray-700 rounded"></div>
              <div className="h-5 w-20 bg-gray-300 dark:bg-gray-700 rounded"></div>
              <div className="h-5 w-14 bg-gray-300 dark:bg-gray-700 rounded"></div>
              <div className="h-5 w-24 bg-gray-300 dark:bg-gray-700 rounded"></div>
            </nav>
            <div className="ml-6 h-8 w-8 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
          </div>
        </div>
      </div>
    </header>
    );
  }

  return (
    <>
     <header
      className={`header top-0 left-0 z-40 flex w-full items-center ${
      sticky
        ? "dark:bg-gray-dark dark:shadow-sticky-dark shadow-sticky fixed z-9999 bg-white/80 backdrop-blur-xs transition"
        : "relative bg-transparent"
        } ${theme === 'light' && '!bg-[var(--color-custom-cream)]' 
      }`}
    >
  <div className="container">
    <div className="relative -mx-4 flex items-center justify-between  py-3 lg:py-4 ">
       {/* Logo */}
      <div className="max-w-full px-4 xl:mr-12">
        <Link href="/" className="header-logo block">
          <Image
            src="/images/logo/logo-2.png"
            alt="linar-studio-logo"
             width={250}
              height={100}
            priority
            className="h-[80px] w-auto md:h-[100px] dark:hidden"
          />
          <Image
            src="/images/logo/logo.png"
            alt="linar-studio-logo"
            width={250}
              height={100}
            priority
            className="hidden h-[80px] w-auto md:h-[100px] dark:block"
          />
        </Link>
      </div>


      {/* Nav + Controls */}
      <div className="flex w-full items-center justify-end px-4">
        <div>
          {/* Mobile Toggler */}
          <button
            onClick={navbarToggleHandler}
            id="navbarToggler"
            aria-label="Mobile Menu"
            className="ring-primary absolute top-1/2 right-4 block -translate-y-1/2 rounded-lg px-3 py-[4px] focus:ring-2 lg:hidden"
          >
            <span
              className={`relative my-1 block h-0.5 w-[24px] bg-black transition-all duration-300 dark:bg-white ${
                navbarOpen ? "top-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`relative my-1 block h-0.5 w-[24px] bg-black transition-all duration-300 dark:bg-white ${
                navbarOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`relative my-1 block h-0.5 w-[24px] bg-black transition-all duration-300 dark:bg-white ${
                navbarOpen ? "top-[-6px] -rotate-45" : ""
              }`}
            />
          </button>

          {/* Desktop Nav */}
          <nav
            id="navbarCollapse"
            className={`navbar border-body-color/50 dark:border-body-color/20 dark:bg-dark absolute right-0 z-30 w-[250px] rounded border-[.5px] bg-white px-6 py-4 duration-300 lg:visible lg:static lg:ml-auto lg:w-auto lg:border-none lg:!bg-transparent lg:p-0 lg:opacity-100 ${
              navbarOpen
                ? "visibility top-full opacity-100"
                : "invisible top-[120%] opacity-0"
            }`}
          >
            <ul className="block lg:flex lg:items-center lg:space-x-8">
              {menuData.map((menuItem, index) => (
                <li key={index} className="group relative">
                  {menuItem.path ? (
                    <Link
                      href={menuItem.path}
                      className={`relative flex items-center py-2 text-[15px] font-medium tracking-wide lg:mr-0 lg:inline-flex lg:px-0 lg:py-3 ${
                        usePathName === menuItem.path
                          ? "text-primary dark:text-white"
                          : "text-dark hover:text-primary dark:text-white/70 dark:hover:text-white"
                      }`}
                    >
                      {menuItem.title}
                      <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-current transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                  ) : (
                    <>
                      <p
                        onClick={() => handleSubmenu(index)}
                        className="text-dark group-hover:text-primary relative flex cursor-pointer items-center justify-between py-2 text-[15px] font-medium tracking-wide lg:mr-0 lg:inline-flex lg:px-0 lg:py-3 dark:text-white/70 dark:group-hover:text-white"
                      >
                        {menuItem.title}
                        <span className="pl-1.5">
                          <svg
                            width="18"
                            height="18"
                            viewBox="0 0 25 24"
                            className="fill-current"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M6.29289 8.8427C6.68342 8.45217 7.31658 8.45217 7.70711 8.8427L12 13.1356L16.2929 8.8427C16.6834 8.45217 17.3166 8.45217 17.7071 8.8427C18.0976 9.23322 18.0976 9.86639 17.7071 10.2569L12 15.964L6.29289 10.2569C5.90237 9.86639 5.90237 9.23322 6.29289 8.8427Z"
                            />
                          </svg>
                        </span>
                        <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-current transition-all duration-300 group-hover:w-full"></span>
                      </p>
                      <div
                        className={`submenu dark:bg-dark relative top-full left-0 rounded-sm bg-white transition-[top] duration-300 group-hover:opacity-100 lg:invisible lg:absolute lg:top-[105%] lg:block lg:w-[240px] lg:p-3 lg:opacity-0 lg:shadow-lg lg:group-hover:visible lg:group-hover:top-full ${
                          openIndex === index ? "block" : "hidden"
                        }`}
                      >
                        {menuItem.submenu.map((submenuItem, index) => (
                          <Link
                            href={submenuItem.path}
                            key={index}
                            className="text-dark hover:text-primary block rounded-sm py-2 text-sm lg:px-2 dark:text-white/70 dark:hover:text-white"
                          >
                            {submenuItem.title}
                          </Link>
                        ))}
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex items-center justify-end pr-12 lg:pr-0">
          <ThemeToggler />
        </div>
      </div>
    </div>
  </div>
     </header>


    </>
  );
};

export default Header;
