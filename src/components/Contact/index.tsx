const Contact = () => {
  return (
    <section id="contact" className="overflow-hidden py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="flex justify-center">
          <div className="w-full px-4 lg:w-8/12 xl:w-7/12">
            <div
              className="mb-12 rounded-md bg-white px-8 py-11 shadow-three dark:bg-gray-dark sm:p-[55px] lg:mb-5 lg:px-10 xl:p-[55px]"
              data-wow-delay=".15s"
            >
              {/* Title */}
              <h2 className="mb-3 text-center text-3xl font-bold text-black dark:text-white sm:text-4xl">
                Contact Linar Studios
              </h2>
              <p className="mb-12 text-center text-base font-medium text-body-color">
                Have a project in mind or need support? Reach out to our team and we’ll get back to you as soon as possible.
              </p>

              {/* Form */}
              <form className="mx-auto max-w-2xl">
                <div className="-mx-4 flex flex-wrap">
                  <div className="w-full px-4 md:w-1/2">
                    <div className="mb-8">
                      <label
                        htmlFor="name"
                        className="mb-3 block text-sm font-medium text-dark dark:text-white"
                      >
                        Your Name
                      </label>
                      <input
                        type="text"
                        placeholder="Enter your name"
                        className="border-stroke w-full rounded-md border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-hidden focus:border-[var(--color-primary)] dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two"
                      />
                    </div>
                  </div>
                  <div className="w-full px-4 md:w-1/2">
                    <div className="mb-8">
                      <label
                        htmlFor="email"
                        className="mb-3 block text-sm font-medium text-dark dark:text-white"
                      >
                        Your Email
                      </label>
                      <input
                        type="email"
                        placeholder="Enter your email"
                        className="border-stroke w-full rounded-md border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-hidden focus:border-[var(--color-primary)] dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two"
                      />
                    </div>
                  </div>
                  <div className="w-full px-4">
                    <div className="mb-8">
                      <label
                        htmlFor="message"
                        className="mb-3 block text-sm font-medium text-dark dark:text-white"
                      >
                        Your Message
                      </label>
                      <textarea
                        name="message"
                        rows={5}
                        placeholder="Enter your message"
                        className="border-stroke w-full resize-none rounded-md border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-hidden focus:border-[var(--color-primary)] dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two"
                      ></textarea>
                    </div>
                  </div>
                  <div className="w-full px-4 text-center">
                    <button
                      type="submit"
                      className="rounded-md bg-[var(--color-accent)] cursor-pointer px-9 py-4 text-base font-medium text-white shadow-md transition duration-300 hover:opacity-90"
                    >
                      Send Message
                    </button>
                  </div>
                </div> 
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;







  // news letter incase for reference
     {/* <div className="w-full px-4 lg:w-5/12 xl:w-4/12">
            <NewsLatterBox />
          </div> */}