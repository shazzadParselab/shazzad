import { redirect } from "@remix-run/node";

export const loader = async () => {
  return redirect("/docs/bangladesh/en");
};

export default function Bangladesh() {  
  return null;
}