"use client"
import { useActionState } from "react"
import { newsletterSignup } from "./action"

const initialState = {
    values: {
        name: "",
        email: "",
    },
    errors: undefined,
}



export default function NewsletterForm() {
    const [state, submitAction, isPending] = useActionState(newsletterSignup, initialState)

    console.log(state.errors);
    

 return (
    <>
    <form className="styles.newsform" action={submitAction}>
        <div>
            <label className="sr-only" htmlFor="name">Navn:</label>
            <input type="text" name="name" id="name" placeholder="Navn" defaultValue={state.values.name}/>
            { state.errors?.name && (<p>{state.errors.name}</p>) }
            { state.errors?.formError && (<p>{state.errors.formError}</p>) }
        </div>
        <div>
            <label className="sr-only" htmlFor="email">Email:</label>
            <input type="email" name="email" id="email" placeholder="Email" defaultValue={state.values.email}/>
            { state.errors?.email && (<p>{state.errors.email}</p>) }
        </div>
        <button type="submit" disabled={isPending}>{isPending ? "Tilmelder...": "Tilmeld"}</button>
    </form>
    </>
)
}
