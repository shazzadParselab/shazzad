import { LoaderFunction, redirect } from "@remix-run/node";

export const loader: LoaderFunction = () => {
  return redirect("/docs/bangladesh/en");
};

export default function BangladeshRedirect() {
  return null; 
}