import type { MetaFunction } from "@remix-run/node";
import { TypeIcon } from "lucide-react";

export const meta: MetaFunction = () => {
  return [{ title: "Canvas" }];
};

export default function ColorBoxes() {


  return (
    <div className="w-full flex flex-col h-screen gap-4 m-4">
      <div className="flex w-full h-[500px] bg-gray-200 rounded-2xl shadow-sm">
      </div>
      <div className="flex w-full bg-gray-50 rounded-2xl shadow-sm p-4">
        <button className="px-3 py-3 bg-white shadow-sm rounded-2xl text-lg text-gray-600 font-semibold flex flex-row gap-1 items-center hover:shadow-lg hover:-translate-y-[0.5px] transition-all duration-150">Add Text <TypeIcon/></button>
      </div>
    </div>
  );
}