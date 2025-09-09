import { LoaderFunction, type MetaFunction } from "@remix-run/node";
import { Form, Outlet, useLoaderData, useNavigate } from "@remix-run/react";
import { useParams } from "@remix-run/react";
import { useState } from "react";
import prisma from "~/db.server";

export const meta: MetaFunction = () => {
  return [{ title: "😊 Bangladesh" }];
};
export const loader:LoaderFunction = async () => {
  const all_division = await prisma.division.findMany({
    include: {
      districts: true,
    },
  });
  return { all_division };
}

export default function Bangladesh() {
  const { all_division } = useLoaderData<typeof loader>();
  const { lan } = useParams();
  const navigate = useNavigate();
  const handleNavigate = (e: any) => {
    const selectedLang = e.target.value;
    navigate(`/docs/bangladesh/${selectedLang}`);
  };
  const [showModal, setShowModal] = useState(false);
  const [showModalDistrict, setShowModalDistrict] = useState(false);

  return (
    <>
      <div className="w-full h-full flex items-center justify-center flex-col">
        <div className="sticky top-0 z-10 bg-white shadow-md rounded-xl p-6 mb-12 w-full max-w-sm">
          {/* Button to open modal */}
          <div className="w-full flex justify-center mb-6 gap-5">
            <button
              className="bg-indigo-700 hover:bg-indigo-600 text-white px-6 py-2 text-sm rounded-md transition duration-150"
              onClick={() => setShowModal(true)}
            >
              Create Division
            </button>
            <button
              className="bg-red-400 hover:bg-red-600 text-white px-6 py-2 text-sm rounded-md transition duration-150"
              onClick={() => setShowModalDistrict(true)}
            >
              Create District
            </button>
          </div>

          {/* Language Selector */}
          <div className="flex flex-col gap-2 w-full">
            <label htmlFor="lang" className="text-sm font-medium text-gray-700">
              Language
            </label>
            <select
              name="lang"
              id="lang"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              value={lan}
              onChange={handleNavigate}
            >
              <option value="en">English</option>
              <option value="bn">Bangla</option>
            </select>
          </div>
        </div>

        <Outlet />

        <>
          {showModal && (
            <>
            <Form onSubmit={() => setShowModal(false)} method="post" action="/docs/create-division">
              <div className="py-12 bg-gray-700 bg-opacity-70 fixed inset-0 z-10 flex items-center justify-center">
                <div className="w-11/12 md:w-2/3 max-w-lg bg-white shadow-md rounded border border-gray-400 p-6 relative">
                  <h1 className="text-xl font-bold text-gray-800 mb-4">
                    Create a New Division
                  </h1>
                  <div className="mb-4">
                    <label
                      htmlFor="name"
                      className="block text-sm font-bold text-gray-700"
                    >
                      Name of Division
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      className="mt-1 block w-full h-10 px-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                  </div>
                  <div className="mb-4">
                    <label
                      htmlFor="title"
                      className="block text-sm font-bold text-gray-700"
                    >
                      Title<span className="text-red-500">*</span>
                    </label>
                    <div>
                      <input
                        id="title"
                        name="title"
                        placeholder="Enter title of Division..."
                        className="mt-1 block w-full h-10 px-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-700"
                      />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label
                      htmlFor="description"
                      className="block text-sm font-semibold text-gray-700 mb-1"
                    >
                      Description
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      placeholder="Enter description..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md resize-y focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                  </div>
                  <div className="flex justify-start space-x-3">
                    <button
                      className="bg-indigo-700 hover:bg-indigo-600 text-white px-6 py-2 text-sm rounded"
                      type="submit"
                      // onClick={() => setShowModal(false)}
                    >
                      Submit
                    </button>
                    <button
                      className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 text-sm rounded"
                      onClick={() => setShowModal(false)}
                    >
                      Cancel
                    </button>
                  </div>
                  <button
                    className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowModal(false)}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              </Form>
            </>
          )}
        </>



          {/* ---------create district modal-------------- */}
        <>
          {showModalDistrict && (
            <>
            <Form onSubmit={() => setShowModalDistrict(false)} method="post" action="/create-district">
              <div className="py-12 bg-gray-700 bg-opacity-70 fixed inset-0 z-10 flex items-center justify-center">
                <div className="w-11/12 md:w-2/3 max-w-lg bg-white shadow-md rounded border border-gray-400 p-6 relative">
                  <h1 className="text-xl font-bold text-gray-800 mb-4">
                    Create a New District
                  </h1>
                  <div className="mb-4">
                    <label htmlFor="div" className="block text-sm font-bold text-gray-700"
                    >
                      Select a Division
                      <span className="text-red-500">*</span>
                    </label>
                   <select name="division" id="div" className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition">
                    
                    {all_division.map((division: any) => (
                      <option key={division.id} value={division.id}>{division.name_en}</option>
                    ))}


                   </select>
                  </div>
                  <div className="mb-4">
                    <label
                      htmlFor="name"
                      className="block text-sm font-bold text-gray-700"
                    >
                      Name of District
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="district_name"
                      className="mt-1 block w-full h-10 px-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                  </div>
                  <div className="mb-4">
                    <label
                      htmlFor="title"
                      className="block text-sm font-bold text-gray-700"
                    >
                      Title<span className="text-red-500">*</span>
                    </label>
                    <div>
                      <input
                        id="title"
                        name="district_title"
                        placeholder="Enter title of Division..."
                        className="mt-1 block w-full h-10 px-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-700"
                      />
                    </div>
                  </div>
                  <div className="mb-4">
                    <label
                      htmlFor="description"
                      className="block text-sm font-semibold text-gray-700 mb-1"
                    >
                      Description
                    </label>
                    <textarea
                      id="description"
                      name="district_description"
                      rows={4}
                      placeholder="Enter description..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md resize-y focus:outline-none focus:ring-2 focus:ring-indigo-700"
                    />
                  </div>
                  <div className="flex justify-start space-x-3">
                    <button
                      className="bg-indigo-700 hover:bg-indigo-600 text-white px-6 py-2 text-sm rounded"
                      type="submit"
                    >
                      Submit
                    </button>
                    <button
                      className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 text-sm rounded"
                      onClick={() => setShowModalDistrict(false)}
                    >
                      Cancel
                    </button>
                  </div>
                  <button
                    className="absolute top-2 right-2 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowModalDistrict(false)}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              </Form>
            </>
          )}
        </>


        <div className="pb-40"></div>
      </div>

      

      
    </>
  );
}
