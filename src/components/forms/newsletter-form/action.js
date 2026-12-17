"use server"

import * as z from 'zod';
import { redirect } from 'next/navigation';

const newsletterSchema = z.object({
    name: z.string().trim().min(1, "Du skal udfylde dit navn."),
    email: z.email("Du skal skrive en gyldig email adresse").trim()
})

export async function newsletterSignup(prevState, formData) {

    const name = formData.get("name");
    const email = formData.get("email");

    const validated = newsletterSchema.safeParse( {name, email })

    if (!validated.success) {
        console.log(z.flattenError(validated.error).fieldErrors);

        return {
            values: { name, email },
            errors: z.flattenError(validated.error).fieldErrors
        }
    }
    
    const response = await fetch("http://localhost:4000/api/v1/subscribers", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        // JSON.stringify gør så vi sender en string istedet for et objekt, så apiet kan tage imod det.
        body: JSON.stringify(validated.data)
    })

    if (!response.ok) {
        return {
            values: { name, email },
            errors: { formError: "Beklager, noget gik galt." }
        }
    }
    
    redirect("/tak")
    
}