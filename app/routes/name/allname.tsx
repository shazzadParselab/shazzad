// export const action = async () => {

//   // const all_division = [
//   //   {id: 1, name: "Dhaka", slug: "dhaka"},
//   //   {id: 2, name: "Chittagong", slug: "chittagong"},
//   //   {id: 3, name: "Khulna", slug: "khulna"},
//   //   {id: 4, name: "Rajshahi", slug: "rajshahi"},
//   //   {id: 5, name: "Barishal", slug: "barishal"},
//   //   {id: 6, name: "Sylhet", slug: "sylhet"},
//   //   {id: 7, name: "Rangpur", slug: "rangpur"},
//   //   {id: 8, name: "Mymensingh", slug: "mymensingh"}
//   // ];
//   // await prisma.division.createMany({
//   //   data: all_division
//   // })
  

//   const all_districts = [
//         { id: 1, name: "Dhaka", slug: "dhaka", divisionId: 1 },
//         { id: 2, name: "Faridpur", slug: "faridpur", divisionId: 1 },
//         { id: 3, name: "Gazipur", slug: "gazipur", divisionId: 1 },
//         { id: 4, name: "Gopalganj", slug: "gopalganj", divisionId: 1 },
//         { id: 5, name: "Kishoreganj", slug: "kishoreganj", divisionId: 1 },
//         { id: 6, name: "Madaripur", slug: "madaripur", divisionId: 1 },
//         { id: 7, name: "Manikganj", slug: "manikganj", divisionId: 1 },
//         { id: 8, name: "Munshiganj", slug: "munshiganj", divisionId: 1 },
//         { id: 9, name: "Narayanganj", slug: "narayanganj", divisionId: 1 },
//         { id: 10, name: "Narsingdi", slug: "narsingdi", divisionId: 1 },
//         { id: 11, name: "Netrokona", slug: "netrokona", divisionId: 1 },
    
//         { id: 12, name: "Bandarban", slug: "bandarban", divisionId: 2 },
//         { id: 13, name: "Brahmanbaria", slug: "brahmanbaria", divisionId: 2 },
//         { id: 14, name: "Chandpur", slug: "chandpur", divisionId: 2 },
//         { id: 15, name: "Chattogram", slug: "chattogram", divisionId: 2 },
//         { id: 16, name: "Cox's Bazar", slug: "coxs-bazar", divisionId: 2 },
//         { id: 17, name: "Cumilla", slug: "cumilla", divisionId: 2 },
//         { id: 18, name: "Feni", slug: "feni", divisionId: 2 },
//         { id: 19, name: "Khagrachari", slug: "khagrachari", divisionId: 2 },
//         { id: 20, name: "Lakshmipur", slug: "lakshmipur", divisionId: 2 },
//         { id: 21, name: "Noakhali", slug: "noakhali", divisionId: 2 },
//         { id: 22, name: "Rangamati", slug: "rangamati", divisionId: 2 },
      
//         { id: 23, name: "Bagerhat", slug: "bagerhat", divisionId: 3 },
//         { id: 24, name: "Chuadanga", slug: "chuadanga", divisionId: 3 },
//         { id: 25, name: "Jhenaidah", slug: "jhenaidah", divisionId: 3 },
//         { id: 26, name: "Khulna", slug: "khulna", divisionId: 3 },
//         { id: 27, name: "Kushtia", slug: "kushtia", divisionId: 3 },
//         { id: 28, name: "Magura", slug: "magura", divisionId: 3 },
//         { id: 29, name: "Meherpur", slug: "meherpur", divisionId: 3 },
//         { id: 30, name: "Narail", slug: "narail", divisionId: 3 },
//         { id: 31, name: "Satkhira", slug: "satkhira", divisionId: 3 },
      
//         { id: 32, name: "Bogra", slug: "bogura", divisionId: 4 },
//         { id: 33, name: "Chapainawabganj", slug: "chapainawabganj", divisionId: 4 },
//         { id: 34, name: "Joypurhat", slug: "joypurhat", divisionId: 4 },
//         { id: 35, name: "Naogaon", slug: "naogaon", divisionId: 4 },
//         { id: 36, name: "Natore", slug: "natore", divisionId: 4 },
//         { id: 37, name: "Pabna", slug: "pabna", divisionId: 4 },
//         { id: 38, name: "Panchagarh", slug: "panchagarh", divisionId: 4 },
//         { id: 39, name: "Rajshahi", slug: "rajshahi", divisionId: 4 },
//         { id: 40, name: "Sirajganj", slug: "sirajganj", divisionId: 4 },
      
//         { id: 41, name: "Barishal", slug: "barishal", divisionId: 5 },
//         { id: 42, name: "Bhola", slug: "bhola", divisionId: 5 },
//         { id: 43, name: "Jhalokati", slug: "jhalokati", divisionId: 5 },
//         { id: 44, name: "Jhalokati", slug: "jhalokati", divisionId: 5 },
//         { id: 45, name: "Patuakhali", slug: "patuakhali", divisionId: 5 },
//         { id: 46, name: "Pirojpur", slug: "pirojpur", divisionId: 5 },
      
//         { id: 47, name: "Habiganj", slug: "habiganj", divisionId: 6 },
//         { id: 48, name: "Moulvibazar", slug: "moulvibazar", divisionId: 6 },
//         { id: 49, name: "Sunamganj", slug: "sunamganj", divisionId: 6 },
//         { id: 50, name: "Sylhet", slug: "sylhet", divisionId: 6 },
      
//         { id: 51, name: "Dinajpur", slug: "dinajpur", divisionId: 7 },
//         { id: 52, name: "Gaibandha", slug: "gaibandha", divisionId: 7 },
//         { id: 53, name: "Kurigram", slug: "kurigram", divisionId: 7 },
//         { id: 54, name: "Lalmonirhat", slug: "lalmonirhat", divisionId: 7 },
//         { id: 55, name: "Nilphamari", slug: "nilphamari", divisionId: 7 },
//         { id: 56, name: "Panchagarh", slug: "panchagarh", divisionId: 7 },
//         { id: 57, name: "Rangpur", slug: "rangpur", divisionId: 7 },
//         { id: 58, name: "Thakurgaon", slug: "thakurgaon", divisionId: 7 },
     
//         { id: 59, name: "Jamalpur", slug: "jamalpur", divisionId: 8 },
//         { id: 60, name: "Mymensingh", slug: "mymensingh", divisionId: 8 },
//         { id: 61, name: "Netrokona", slug: "netrokona", divisionId: 8 },
//         { id: 62, name: "Sherpur", slug: "sherpur", divisionId: 8 },
     
//   ];

//   await prisma.district.createMany({
//     data: all_districts,
//   });

//   return redirect("/docs/bangladesh");
// };






{/* <div className="flex flex-col items-center justify-center mt-4">
          <h1 className="text-xl font-bold mb-2">Division</h1>
          {all_division.length > 0 ? (
            <>{all_division.map((divisioin)=>
              <h1 key={divisioin.id}> {divisioin.name}</h1>
            )}</>
          ) : (
            <></>
          )}
          </div> */}
          {/* <div className="flex flex-col items-center justify-center mt-4">
            <h1 className="text-xl font-bold mb-2">District</h1>
            <div className="flex gap-4 mt-4">
              {all_district.length > 0 ? (
                <>
                <div>
                  <h1 className="text-xl font-bold mb-2">Dhaka</h1>
                  {all_district.map((district)=>
                    <>
                      {district.divisionId == 1?(<>
                      <p key={district.id}>{district}</p>
                      </>):(<></>)}
                    </>
                  )}
                </div>
                <div>
                  <h1 className="text-xl font-bold mb-2">Chittagong</h1>
                  {all_district.map((district)=>
                    <>
                      {district.divisionId == 2?(<>
                      <p key={district.id || district.name}>{district.name}</p>
                      </>):(<></>)}
                    </>
                  )}
                </div>

                <div>
                  <h1 className="text-xl font-bold mb-2">Barishal</h1>
                  {all_district.map((district)=>
                    <>
                      {district.divisionId == 5?(<>
                      <p key={district.id || district.name}>{district.name}</p>
                      </>):(<></>)}
                    </>
                  )}
                </div>

                <div>
                  <h1 className="text-xl font-bold mb-2">Khulna</h1>
                  {all_district.map((district)=>
                    <>
                      {district.divisionId == 3?(<>
                      <p key={district.id || district.name}>{district.name}</p>
                      </>):(<></>)}
                    </>
                  )}
                </div>

                <div>
                  <h1 className="text-xl font-bold mb-2">Rajshahi</h1>
                  {all_district.map((district)=>
                    <>
                      {district.divisionId == 4?(<>
                      <p key={district.id || district.name}>{district.name}</p>
                      </>):(<></>)}
                    </>
                  )}
                </div>

                <div>
                  <h1 className="text-xl font-bold mb-2">Sylhet</h1>
                  {all_district.map((district)=>
                    <>
                      {district.divisionId == 6?(<>
                      <p key={district.id || district.name}>{district.name}</p>
                      </>):(<></>)}
                    </>
                  )}
                </div>

                <div>
                  <h1 className="text-xl font-bold mb-2">Rangpur</h1>
                  {all_district.map((district)=>
                    <>
                      {district.divisionId == 7?(<>
                      <p key={district.id || district.name}>{district.name}</p>
                      </>):(<></>)}
                    </>
                  )}
                </div>

                <div>
                  <h1 className="text-xl font-bold mb-2">Mymensingh</h1>
                  {all_district.map((district)=>
                    <>
                      {district.divisionId == 8?(<>
                      <p key={district.id || district.name}>{district.name}</p>
                      </>):(<></>)}
                    </>
                  )}
                </div>
                
                </>
              ) : (
                <></>
              )}
            </div>
          </div> */}




    //       const loaderData = useLoaderData();
    // const strapiBaseUrl = loaderData?.strapiBaseUrl;

    // const [searchParams, setSearchParams] = useSearchParams();
    // const newParams = new URLSearchParams(searchParams);

    // const [blogData, setBlogData] = useState([]);
    // const [latestBlogData, setLatestBloglData] = useState("");
    // const [categories, setCategories] = useState([]);

    // const [selectedCategory, setSelectedCategory] = useState("");
    // const [sortBy, setSortBy] = useState("");
    
    // const [pageNumber, setPageNumber] = useState(1);
    // const [pagination, setPagination] = useState({});

    // const handleSelectedCategory = async (newValue) => {
    //     setSelectedCategory(newValue);
    //     newParams.set("category", newValue);
    //     setSearchParams(newParams, { replace: true, preventScrollReset: true });
    // }

    // const handleSortBy = (event) => {
    //     const sortData = event.target.value;
    //     setSortBy(sortData);
    //     newParams.set("sort", sortData);
    //     setSearchParams(newParams, { replace: true, preventScrollReset: true });
    // }
    

    // useEffect(()=> {
    //     if (loaderData?.blogs?.length > 0) {
    //         setBlogData(loaderData.blogs);
    //         setLatestBloglData(loaderData?.latestBlog);
    //         setPagination(loaderData?.meta?.pagination);
    //         setCategories(loaderData?.categoryData);

    //         newParams.get("category") ? setSelectedCategory(newParams.get("category")) : setSelectedCategory("");
    //         newParams.get("sort") ? setSortBy(newParams.get("sort")) : setSortBy("");
    //     }
    // }, [loaderData]);

    // useEffect(()=> {
    //     setPageNumber(pagination?.page);
    // },[pagination])

















    // <div className="flex flex-col items-center justify-center">
    //       <div>
    //         <button
    //           type="button"
    //           onClick={() => {
    //             setLanguage((prev) =>
    //               prev === "english" ? "bangla" : "english"
    //             );
    //           }}
    //           className="px-4 py-2 my-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
    //         >
    //           Change Language
    //         </button>
    //         <p className="mt-2 text-sm text-gray-500">
    //           Current language: {language}
    //         </p>
    //       </div>
    //       <h1 className="text-3xl font-bold mb-4">Bangladesh</h1>
    //       <label htmlFor="division" className="mb-2">
    //         Select Division:
    //       </label>
    //       <select
    //         name="division"
    //         id="division"
    //         className="mb-4 p-2 border rounded"
    //         onChange={(e) => setDivision(e.target.value)}
    //       >
    //         {all_division.map((division) => (
    //           <option
    //             key={division.id}
    //             value={
    //               language === "english" ? division.slug : division.name_bn
    //             }
    //           >
    //             {language === "english" ? division.name_en : division.name_bn}
    //           </option>
    //         ))}
    //       </select>
    //       <div>
    //         <h2 className="text-2xl font-bold mb-4">
    //           {language === "english" ? "Title:" : "শিরোনাম:"}
    //         </h2>
    //         <h2 className=" mb-4">
    //           {language === "english"
    //             ? all_division.find((div) => div.slug === division)?.title_en
    //             : all_division.find((div) => div.slug === division)?.title_bn}
    //         </h2>
    //         <h2 className="text-2xl font-bold mb-4">
    //           {language === "english" ? "Details:" : "বিস্তারিত:"}{" "}
    //         </h2>
    //         <p className="mb-4">
    //           {language === "english"
    //             ? all_division.find((div) => div.slug === division)
    //                 ?.description_en
    //             : all_division.find((div) => div.slug === division)
    //                 ?.description_bn}
    //         </p>
    //       </div>
    //     </div>

    //     <div className="my-2 border mx-auto w-10/12 justify-center flex items-center rounded-md shadow-md">
    //       <div className="w-full">
    //       <span className="ml-auto leading-10">* Required</span>
    //       <label htmlFor="name"></label>
    //         <input
    //           type='text'
    //           name="name"
    //           id="name"
    //           className="w-full h-12 px-4 py-1 rounded-r-md border border-gray-100 text-gray-800 focus:outline-none"
    //         />
    //       </div>
    //     </div>
    //     <div className="my-2 border mx-auto w-10/12 justify-center flex items-center rounded-md shadow-md">
    //       <div>
    //         <button
    //           type="submit"
    //           className="flex items-center bg-gray-100 rounded-l-md border border-white justify-center w-12 h-12 text-white "
    //         >
    //           <svg
    //             xmlns="http://www.w3.org/2000/svg"
    //             className="h-5 w-5 text-gray-900"
    //             viewBox="0 0 20 20"
    //             fill="currentColor"
    //           >
    //             <path
    //               fillRule="evenodd"
    //               d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
    //               clipRule="evenodd"
    //             />
    //           </svg>
    //         </button>
    //       </div>

    //       <div className="w-full">
    //         <input
    //           type=""
    //           className="w-full h-12 px-4 py-1 rounded-r-md border border-gray-100 text-gray-800 focus:outline-none"
    //         />
    //       </div>
    //     </div>
    //     <div className="my-2 border mx-auto w-10/12 justify-center flex items-center rounded-md shadow-md">
    //       <div>
    //         <button
    //           type="submit"
    //           className="flex items-center bg-gray-100 rounded-l-md border border-white justify-center w-12 h-12 text-white"
    //         >
    //           <svg
    //             xmlns="http://www.w3.org/2000/svg"
    //             className="h-5 w-5 text-gray-900"
    //             viewBox="0 0 20 20"
    //             fill="currentColor"
    //           >
    //             <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
    //           </svg>
    //         </button>
    //       </div>

    //       <div className="w-full">
    //         <input
    //           type="search"
    //           className="w-full h-12 px-4 py-1 rounded-r-md border border-gray-100 text-gray-800 focus:outline-none"
    //         />
    //       </div>
    //     </div>




















//     import { redirect, type MetaFunction } from "@remix-run/node";
// import { Form, Outlet, useLoaderData } from "@remix-run/react";
// import { useCallback, useState } from "react";
// import prisma from "~/db.server";

// export const meta: MetaFunction = () => {
//   return [{ title: "😊 Bangladesh" }];
// };
// export const loader = async () => {
//   const all_division = await prisma.division.findMany();
//   const all_district = await prisma.district.findMany();
//   return { all_division, all_district };
// };

// export default function Bangladesh() {
//   const { all_division, all_district } = useLoaderData<typeof loader>();

//   const [division, setDivision] = useState<string>("dhaka");
//   const [language, setLanguage] = useState<string>("english");

//   console.log("division---:", division);



  
//   return (
//     <>
//       <style>
//         {`
        
//       `}
//       </style>

//       <div className="w-full h-full flex items-center justify-center flex-col">
//         <Outlet/>
//         <div className="pb-40"></div>
//       </div>
//     </>
//   );
// }

// export const action = async () => {

//   const all_division = [
//    {slug:"dhaka",
//     name_en: "Dhaka",
//     name_bn: "ঢাকা",
//     title_en: "This is Dhaka",
//     title_bn: "ঢাকা",
//     subtitle_en: "Dhaka",
//     subtitle_bn: "ঢাকা",
//     description_en: "Dhaka is the capital of Bangladesh, known for its rich history and cultural heritage.",
//     description_bn: "ঢাকা বাংলাদেশ রাজধানী, যা তার সমৃদ্ধ ইতিহাস এবং সাংস্কৃতিক ঐতিহ্যের জন্য পরিচিত।"
//    },
//    {slug:"chittagong",
//     name_en: "Chittagong",
//     name_bn: "চট্টগ্রাম",
//     title_en: "This is Chittagong",
//     title_bn: "চট্টগ্রাম",
//     subtitle_en: "Chittagong",
//     subtitle_bn: "চট্টগ্রাম",
//     description_en: "Chittagong is a major seaport and the second-largest city in Bangladesh.",
//     description_bn: "চট্টগ্রাম বাংলাদেশের একটি প্রধান সমুদ্রবন্দর এবং দ্বিতীয় বৃহত্তম শহর।"
//    },
//    {
//     slug:"rajshahi",
//     name_en: "Khulna",
//     name_bn: "খুলনা",
//     title_en: "This is Khulna",
//     title_bn: "খুলনা",
//     subtitle_en: "Khulna",
//     subtitle_bn: "খুলনা",
//     description_en: "Khulna is known for the Sundarbans, the largest mangrove forest in the world.",
//     description_bn: "খুলনা সুন্দরবনের জন্য পরিচিত, যা বিশ্বের বৃহত্তম ম্যানগ্রোভ বন।"
//    }
//   ];
//   await prisma.division.createMany({
//     data: all_division
//   })
//   return redirect("/docs/bangladesh");
// }
