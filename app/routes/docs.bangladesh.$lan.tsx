import { LoaderFunction } from "@remix-run/node";
import { useLoaderData, useParams } from "@remix-run/react";
import prisma from "~/db.server";

export const loader:LoaderFunction = async () => {
    const all_division = await prisma.division.findMany({
        include: {
            districts: true
        }
    });
    return {all_division};
}


export default function Bangladesh() {
    const {all_division} = useLoaderData<typeof loader>();
    const {lan} = useParams();
    return (
    <>

      <div className="w-full h-full flex items-center justify-center flex-col">
    
        {/*------------------------ English translate side------------------- */}
        {lan === "en" && 
            <>
                <hr className=" w-full my-2 border-t-2 border-gray-200 dark:border-gray-700 rounded-full" />
                {all_division.map((division: any) => (
                    <div key={division.id} className="w-full h-full flex flex-col ms-5">
                        <ul>
                        <li>
                            <h1><strong>Name of Division:</strong> {division.name_en}</h1>
                            <p><strong>Title:</strong> {division.title_en}</p>
                            <p><strong>Description:</strong> {division.description_en}</p>
                            <div>
                                <div><strong>Districts:</strong></div>
                                {division.districts.map((district: any) => (
                                    <ul className="ps-10" key={district.id}>
                                    <li><strong>Name: </strong>{district.name_en}</li>
                                    <li><strong>Title: </strong>{district.title_en}</li>
                                    <li><strong>Description: </strong>{district.description_en}</li>
                                    <hr className="w-full my-2 border-t-2 border-gray-200 dark:border-gray-700" />
                                    </ul>
                                ))}
                            </div>
                        </li>
                        </ul>

                        <hr className=" w-full my-2 border-t-2 border-gray-200 dark:border-gray-700 rounded-full" />
                    </div>
                    ))}
                    <hr className=" w-full my-2 border-t-2 border-gray-200 dark:border-gray-700 rounded-full" />


            </>
        }


        {/*------------------------ Bangla translate side------------------- */}

        {lan === "bn" &&
            <>
                <hr className=" w-full my-2 border-t-2 border-gray-200 dark:border-gray-700 rounded-full" />
                {all_division?<>
                {all_division.map((division:any) =>(
                    <div key={division.id} className="w-full h-full flex flex-col ms-5">
                        <ul>
                            <li>
                                <h1><strong>বিভাগের নাম :</strong> {division.name_bn}</h1>
                                <p><strong>শিরোনাম :</strong> {division.title_bn}</p>
                                <p><strong>বর্ণনা :</strong> {division.description_bn}</p>
                                <div>
                                <div><strong>জেলা :</strong></div>
                                {division.districts.map((district: any) => (
                                    <ul className="ps-10" key={district.id}>
                                    <li><strong>জেলা নাম : </strong>{district.name_bn}</li>
                                    <li><strong>শিরোনাম: </strong>{district.title_bn}</li>
                                    <li><strong>বর্ণনা: </strong>{district.description_bn}</li>
                                    <hr className="w-full my-2 border-t-2 border-gray-200 dark:border-gray-700" />
                                    </ul>
                                ))}
                            </div>
                            </li>
                        </ul>
                        
                    <hr className=" w-full my-2 border-t-2 border-gray-200 dark:border-gray-700 rounded-full" />
                    </div>
                    )
                )}
                </>:<></>}

                <hr className=" w-full my-2 border-t-2 border-gray-200 dark:border-gray-700 rounded-full" />
            </>
         
         }
      </div>
    </>
  );
}