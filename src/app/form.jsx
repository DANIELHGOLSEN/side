"use client"

import { useActionState } from "react";
import { createPost } from './action'


const [state, dispatchAction, isPending] = useActionState(reducerAction, initialState)


export function Form() {
    return (
        <>
            <form action={createPost}>
                <input type="text" name="navn" placeholder='Navn'/>
                <input type="text" name="email" placeholder='Email'/>
                <button type="submit">Subscribe</button>
            </form>
        </>
    )
}