"use client";
import Image from "next/image";
import Link from "next/link";

const Footer = () => {

      const navLinks = [
  { title: "Home", link: "/" },
  { title: "About Us", link: "/about" },
  { title: "Services", link: "/services" },
  { title: "Blog", link: "/blog" },
  { title: "Watch", link: "/watch-now" },
  { title: "Contact Us", link: "/contact" },
];

  return (
    <footer className="relative z-10 pt-6 pb-6 bg-[var(--color-secondary-emerald)]">
      <div className="container">
        <div className="-mx-4 flex flex-wrap items-start">
          {/* Logo + Tagline */}
          <div className="w-full px-4 md:w-1/2 lg:w-2/12 xl:w-2/12">
            <div className="mb-4 max-w-[360px]">
              <Link href="/" className="mb-2 inline-block">
                <Image
                  src="/images/logo/logo-2.png"
                  alt="linar-studio-logo"
                  width={250}
                  height={100}
                  priority
                  className="h-[50px] w-auto md:h-[70px] dark:hidden"
                />
                <Image
                  src="/images/logo/logo.png"
                  alt="linar-studio-logo"
                  width={250}
                  height={100}
                  priority
                  className="hidden h-[50px] w-auto md:h-[70px] dark:block"
                />
              </Link>
              <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                African Stories. Global Stage.
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-2/12">
            <div className="mb-4">
              <h2 className="mb-2 text-base font-bold text-black dark:text-white">
                Links
              </h2>
              <ul>
                {navLinks.map(({ title, link }) => (
                  <li key={title}>
                    <Link
                      href={link}
                      className="mb-1 block text-sm text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                    >
                      {title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Icons */}
          <div className="w-full px-4 md:w-1/2 lg:w-2/12">
            <div className="mb-4">
              <h2 className="mb-2 text-base font-bold text-black dark:text-white">
                Follow Us
              </h2>
              <div className="flex space-x-3">
                {/* YouTube */}
                <a
                  href="https://www.youtube.com/@linarnimationtv"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-body-color hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                >
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.5 6.2s-.2-1.6-.9-2.3c-.9-.9-1.9-.9-2.3-1-3.2-.2-8.1-.2-8.1-.2h-.1s-4.9 0-8.1.2c-.4 0-1.4.1-2.3 1-.7.7-.9 2.3-.9 2.3S0 8.2 0 10.3v1.4c0 2.1.2 4.1.2 4.1s.2 1.6.9 2.3c.9.9 2 .9 2.5 1 1.8.2 7.6.2 7.6.2s4.9 0 8.1-.2c.4 0 1.4-.1 2.3-1 .7-.7.9-2.3.9-2.3s.2-2 .2-4.1V10.3c0-2.1-.2-4.1-.2-4.1zM9.5 13.8V8.9l5.3 2.5-5.3 2.4z" />
                  </svg>
                </a>
                {/* Instagram */}
                <a
                  href="https://www.instagram.com/linarnimationtv?igsh=NmJza2RkOTRla3Fh&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-body-color hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                >
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm0 2h10c1.6 0 3 1.4 3 3v10c0 1.6-1.4 3-3 3H7c-1.6 0-3-1.4-3-3V7c0-1.6 1.4-3 3-3zm5 2.5A5.5 5.5 0 0012 15a5.5 5.5 0 100-11zm0 2a3.5 3.5 0 110 7 3.5 3.5 0 010-7zm5.2-1.7a1.1 1.1 0 100 2.2 1.1 1.1 0 000-2.2z" />
                  </svg>
                </a>
                {/* TikTok */}
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-body-color hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                >
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.6 2h2.2c.1 1.1.6 2.2 1.3 3 .7.7 1.7 1.2 2.7 1.3v2.2c-1.2 0-2.3-.3-3.4-.9v7.6c0 2.9-2.3 5.2-5.2 5.2S5 18.1 5 15.2c0-2.9 2.3-5.2 5.2-5.2.4 0 .9.1 1.3.2v2.4c-.3-.1-.7-.2-1-.2-1.6 0-2.9 1.3-2.9 2.9s1.3 2.9 2.9 2.9 2.9-1.3 2.9-2.9V2z" />
                  </svg>
                </a>
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/share/1cSmAymFvC/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-body-color hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                >
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 12a10 10 0 10-11.6 9.9v-7h-2v-2.9h2v-2.2c0-2 1.2-3.2 3.1-3.2.9 0 1.8.2 1.8.2v2h-1c-1 0-1.3.6-1.3 1.3v1.9h2.3l-.4 2.9h-1.9v7A10 10 0 0022 12z" />
                  </svg>
                </a>
                {/* LinkedIn */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-body-color hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                >
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M4.98 3.5C4.98 4.9 3.9 6 2.5 6S0 4.9 0 3.5 1.1 1 2.5 1 5 2.1 5 3.5zM0 24h5V7H0v17zM8 7h5v2.6h.1c.7-1.3 2.4-2.6 4.9-2.6 5.3 0 6.3 3.4 6.3 7.9V24h-5v-7.7c0-1.8 0-4-2.4-4s-2.8 1.9-2.8 3.9V24H8V7z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Contact + Map Wrapper */}
          <div className="w-full px-4 sm:w-1/2 md:w-1/2 lg:w-6/12 flex flex-col lg:flex-row lg:space-x-3 items-start">
            {/* Contact */}
            <div className="mb-3 lg:mb-0 lg:w-1/2 flex flex-col justify-start">
              <h2 className="mb-2 text-base font-bold text-black dark:text-white">
                Contact
              </h2>
              <ul>
                <li className="mb-1">
                  <a
                    href="mailto:linar.cr8@gmail.com"
                    className="text-sm text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                  >
                    linar.cr8@gmail.com
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/2348012345678"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-body-color duration-300 hover:text-primary dark:text-body-color-dark dark:hover:text-primary"
                  >
                    WhatsApp Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Google Map */}
            <div className="lg:w-1/2 h-[120px] md:h-[140px] lg:h-[160px] rounded-lg overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3963.821693809163!2d3.2311200758167686!3d6.544186422920926!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x103b85875c0add4b%3A0x4718312c79c55e25!2sLinar%20Studios!5e0!3m2!1sen!2sng!4v1759508102955!5m2!1sen!2sng"
                width="100%"
                height="100%"
                allowFullScreen
                loading="lazy"
                className="border-0"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="h-px w-full bg-linear-to-r from-transparent via-[#D2D8E183] to-transparent dark:via-[#959CB183] my-2"></div>
        <div className="py-2">
          <p className="text-center text-sm text-body-color dark:text-white">
            © {new Date().getFullYear()} Linar Studio. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
