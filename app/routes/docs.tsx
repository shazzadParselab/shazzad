import type { MetaFunction } from "@remix-run/node";
import { NavLink, Outlet } from "@remix-run/react";

export const meta: MetaFunction = () => {
  return [
    { title: "Help Text" },
    { name: "description", content: "Welcome to Remix!" },
  ];
};

export default function Index() {

return (
    <>
      <div className="flex min-h-screen w-full flex-col overflow-x-hidden antialiased selection:bg-blue-200 selection:text-black dark:selection:bg-blue-800 dark:selection:text-white bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-200">
        {/* ---------------header navbar--------- */}

        <header className="flex border-b py-4 px-4 sm:px-10 bg-white font-sans min-h-[70px] tracking-wide relative z-50">
          <div className="flex flex-wrap items-center gap-4 w-full">
            <a href="/">
              <h3 className="text-2xl font-semibold">Logo</h3>
            </a>

            <div className="lg:!flex lg:flex-auto lg:ml-12 max-lg:hidden max-lg:before:fixed max-lg:before:bg-black max-lg:before:opacity-50 max-lg:before:inset-0 max-lg:before:z-50">
              <div className="lg:!flex lg:flex-auto max-lg:fixed max-lg:bg-white max-lg:w-1/2 max-lg:min-w-[300px] max-lg:top-0 max-lg:left-0 max-lg:p-6 max-lg:h-full max-lg:shadow-md max-lg:overflow-auto z-50">
                <ul className="lg:flex lg:gap-x-8 max-lg:space-y-2">
                  <li className="max-lg:border-b max-lg:py-3">
                    <a
                      href="/"
                      className="hover:text-[#007bff] text-gray-600 block font-bold text-[15px]"
                    >
                      Home
                    </a>
                  </li>
                  <li className="max-lg:border-b max-lg:py-3">
                    <a
                      href="/docs"
                      className="hover:text-[#007bff] text-[#007bff] block font-bold text-[15px]"
                    >
                      Docs
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex items-center ml-auto space-x-6">
              <a
                href="#"
                className="hover:text-[#007bff] text-gray-600 block font-bold text-[15px]"
              >
                Login
              </a>
              <div className="border-l border-[#333] h-6 max-lg:hidden"></div>
              <a
                href="#"
                className="hover:text-[#007bff] text-gray-600 block font-bold text-[15px]"
              >
                Registration
              </a>
            </div>
          </div>
        </header>

        <div className="flex">
          {/* ------------------side bar------------------ */}
          <aside className="flex flex-col w-64 h-screen px-5 py-8 overflow-y-auto bg-white border-r rtl:border-r-0 rtl:border-l dark:bg-gray-900 dark:border-gray-700">
            <div className="flex flex-col justify-between flex-1 mt-6">
              <nav className="-mx-3 space-y-6 ">
                <div className="space-y-3 ">
                  

                  <NavLink
                    prefetch="intent"
                    to="/docs/guides"
                    className={({ isActive, isPending }) =>
                      `flex items-center px-3 py-2 rounded-lg transition-colors duration-300 transform 
                        ${
                          isActive
                            ? "bg-gray-200 text-gray-900 dark:bg-gray-900 dark:text-white"
                            : "text-gray-600 dark:text-gray-200"
                        } 
                        ${
                          isPending
                            ? "opacity-50"
                            : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700"
                        }`
                    }
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z"
                      />
                    </svg>

                    <span className="mx-2 text-sm font-medium">Guides</span>
                  </NavLink>

                  <NavLink
                    prefetch="intent"
                    to="/docs/faq"
                    className={({ isActive, isPending }) =>
                      `flex items-center px-3 py-2 rounded-lg transition-colors duration-300 transform 
                        ${
                          isActive
                            ? "bg-gray-200 text-gray-900 dark:bg-gray-900 dark:text-white"
                            : "text-gray-600 dark:text-gray-200"
                        } 
                        ${
                          isPending
                            ? "opacity-50"
                            : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700"
                        }`
                    }
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
                      />
                    </svg>

                    <span className="mx-2 text-sm font-medium">FAQ</span>
                  </NavLink>

                  <NavLink
                    prefetch="intent"
                    to="/docs/colorBoxes"
                    className={({ isActive, isPending }) =>
                      `flex items-center px-3 py-2 rounded-lg transition-colors duration-300 transform 
                        ${
                          isActive
                            ? "bg-gray-200 text-gray-900 dark:bg-gray-900 dark:text-white"
                            : "text-gray-600 dark:text-gray-200"
                        } 
                        ${
                          isPending
                            ? "opacity-50"
                            : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700"
                        }`
                    }
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
                      />
                    </svg>

                    <span className="mx-2 text-sm font-medium">Color Box</span>
                  </NavLink>

                  <NavLink
                    prefetch="intent"
                    to="/docs/bangladesh"
                    className={({ isActive, isPending }) =>
                      `flex items-center px-3 py-2 rounded-lg transition-colors duration-300 transform 
                        ${
                          isActive
                            ? "bg-gray-200 text-gray-900 dark:bg-gray-900 dark:text-white"
                            : "text-gray-600 dark:text-gray-200"
                        } 
                        ${
                          isPending
                            ? "opacity-50"
                            : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700"
                        }`
                    }
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
                      />
                    </svg>

                    <span className="mx-2 text-sm font-medium">Bangladesh</span>
                  </NavLink>






                  <NavLink
                    prefetch="intent"
                    to="/docs/canvas"
                    className={({ isActive, isPending }) =>
                      `flex items-center px-3 py-2 rounded-lg transition-colors duration-300 transform 
                        ${
                          isActive
                            ? "bg-gray-200 text-gray-900 dark:bg-gray-900 dark:text-white"
                            : "text-gray-600 dark:text-gray-200"
                        } 
                        ${
                          isPending
                            ? "opacity-50"
                            : "hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-700"
                        }`
                    }
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z"
                      />
                    </svg>

                    <span className="mx-2 text-sm font-medium">Canvas</span>
                  </NavLink>
                </div>
              </nav>
            </div>
          </aside>

          {/* -------------------Index--------------------- */}
          <Outlet />
        </div>
      </div>
    </>
  );
}
