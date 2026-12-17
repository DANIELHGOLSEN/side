import { getAccessToken } from "@/lib/auth"

export default async function AdminPage() {

    await auth()

    return (
        <>
            <h1>Dette er super hemmelige sted. Shhhhh!</h1>
        </>
    )
}