'use server'

import * as z from 'zod'
import { cookies } from "next/headers"
import { redirect } from 'next/navigation'


export default async function logAction(prevState, formData) {
    const username = formData.get("username")
    const password = formData.get("password")
}


export async function createPost(formData) {
    const name = formData.get('navn')
    const email = formData.get('email')

    console.log(name, email);
    
    const response = await fetch("http://Localhost:4000/api/v1/subscribers", {
        method: "POST",

        headers: {
            "Content-Type": "application.json"
        },
        body: JSON.stringify ({name, email})
    })
    const data = await response.json()
}

const result = fetch("http://localhost:4000/auth/token", {
    method: "POST",
    headers:{
        "Content-Type": "application/json"
    },
    body: JSON.stringify(validate.data)
})

if (!result.ok) {
    return {
        username,
        password,
        errors: {
            formError: "Brugernavn eller adgangskode er ikke korrekt."
        }
    }
}

const data = await result.json();


cookieStore.set("accessToken", data.token, {
    maxAge: 60 * 60,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict"
})

redirect("/admin")