import { ActionFunction, redirect } from "@remix-run/node";
import slugify from 'slugify';
import prisma from "~/db.server";

export const action:ActionFunction = async ({request}) => {
    const formData = await request.formData();
    const name_en = formData.get("name") as string;
    const title_en = formData.get("title") as string;
    const discription_en = formData.get("description") as string;
    const slug_name = slugify(name_en, { lower: true, strict: true, replacement: "-", trim: true, remove: /[^\w\s-]/g, });

    // const name_bn = await googleTranslate(division_name, { from: 'en', to: 'bn' });
    // const title_bn = await googleTranslate(division_title, { from: 'en', to: 'bn' });
    // const discription_bn = await googleTranslate(division_discription, { from: 'en', to: 'bn' });
    // const subtitle_bn = await googleTranslate(division_title, { from: 'en', to: 'bn' });
 

        const new_division = {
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
        await prisma.division.create({
            data: new_division,
        })

    
    return redirect("/docs/bangladesh/en");
}

export default function CreateDivision() {
    return(
        <>
        <h1>
            this is create division page
        </h1>
        </>
    );
}