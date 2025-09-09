import { ActionFunction, redirect } from "@remix-run/node";
import prisma from "~/db.server";
import slugify from 'slugify';

export const action:ActionFunction = async ({request}) => {
    const formData = await request.formData();
    const name_en = formData.get("district_name") as string;
    const title_en = formData.get("district_title") as string;
    const discription_en = formData.get("district_description") as string;
    const division_id = parseInt(formData.get("division") as string, 10);
    const slug_name = slugify(name_en, { lower: true, strict: true, replacement: "-", trim: true, remove: /[^\w\s-]/g, });


    const new_districts = {
            division_id:division_id,
            slug: slug_name,
            name_en: name_en,
            name_bn: name_en,
            title_en: title_en,
            title_bn: title_en,
            subtitle_en: title_en,
            subtitle_bn: title_en,
            description_en: discription_en,
            description_bn: discription_en
        }
    await prisma.district.create({
        data: new_districts,
    })
    return redirect("/docs/bangladesh/en");

}

export default function CreateDistrict() {
    return(
        <>
            <h1>this is create district page</h1>
        </>
    );
}