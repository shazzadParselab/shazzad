import { LoaderFunctionArgs } from "@remix-run/node";
import {
  useLoaderData,
  Form,
  useSubmit,
  useNavigation,
} from "@remix-run/react";
import { useCallback, useState } from "react";


export const loader = async ({ request }: LoaderFunctionArgs) => {
  const url = new URL(request.url);
  const question = url.searchParams.get("q") || "";
  return { question, };
};

export default function FAQ() {
  const { question } = useLoaderData<typeof loader>();
  const submit = useSubmit();
  const navigation = useNavigation();
 

  const [isAdding, setIsAdding] = useState(false);
  const [addQuestion, setAddQuestion] = useState("");
  const [addAnswer, setAddAnswer] = useState("");

  const handleAddClick = () => {
    setIsAdding(true);
  };

  return (
    <>
      <div key={"faq"} className="lg:container lg:mx-auto lg:py-16 md:py-12 md:px-6 py-12 px-4 w-full">
        <h1 className="text-center dark:text-white lg:text-4xl text-3xl lg:leading-9 leading-7 text-gray-800 font-semibold">
          FAQ's
        </h1>

        {/* ---------------search------------ */}
        <div className="lg:mt-12 bg-gray-100 dark:bg-gray-800 md:mt-10 mt-8 lg:py-7 lg:px-6 md:p-6 py-6 px-4 lg:w-8/12 w-full mx-auto">
          <div className="flex justify-between md:flex-row flex-col">
            <div className="flex justify-center items-center w-full gap-4">
              <h2 className="font-medium dark:text-white text-xl leading-5 text-gray-800 lg:mb-2 mb-4">
                Questions
              </h2>
              <div className="relative w-full max-w-md">
                <Form
                  id="search-form"
                  role="search"
                  onChange={(event) => {
                    const isFirstSearch = question === null;
                    submit(event.currentTarget, {
                      replace: !isFirstSearch,
                    });
                  }}
                >
                  <input
                    defaultValue={question || ""}
                    name="q"
                    type="search"
                    placeholder="Search..."
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-800 focus:outline-none dark:bg-gray-800 dark:border-gray-600 dark:text-white"
                  />
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500 dark:text-gray-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-4.35-4.35M16 10a6 6 0 1 0-12 0 6 6 0 0 0 12 0z"
                    />
                  </svg>
                </Form>
              </div>
              <button
                onClick={handleAddClick}
                className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center text-2xl hover:bg-blue-600 focus:outline-none"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="lg:w-8/12 w-full mx-auto">
          {isAdding && (
            <Form method="post" action="/docs/faq">
              <div className="mt-4">
                <div className="mb-2">
                  <label htmlFor="question" className="block text-gray-800">
                    Question:
                  </label>
                  <input
                    id="question"
                    name="question"
                    type="text"
                    className="w-full p-2 mt-2 border rounded-md"
                    value={addQuestion}
                    onChange={(e) => setAddQuestion(e.target.value)}
                    placeholder="Enter question"
                    required
                  />
                </div>
                <div className="mb-2">
                  <label htmlFor="answer" className="block text-gray-800">
                    Answer:
                  </label>
                  <textarea
                    id="answer"
                    name="answer"
                    className="w-full p-2 mt-2 border rounded-md"
                    value={addAnswer}
                    onChange={(e) => setAddAnswer(e.target.value)}
                    placeholder="Enter answer"
                    rows={4}
                    required
                  />
                </div>
                <div className="flex justify-start gap-4 mt-4">
                  {navigation.state === "loading" ? (
                    <div className="flex justify-center items-center">
                      <div className="w-16 h-16 border-t-4 border-green-500 border-solid rounded-full animate-spin"></div>
                    </div>
                  ) : (
                    <>
                      <button
                        type="submit"
                        className="px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-green-600"
                      >
                        Save
                      </button>

                      <button
                        onClick={() => setIsAdding(false)}
                        className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-gray-600"
                      >
                        Cancel
                      </button>
                    </>
                  )}
                </div>
              </div>
            </Form>
          )}

          <hr className="w-full lg:mt-10 md:mt-12 md:mb-8 my-8" />

         
        </div>
      </div>
    </>
  );
}

