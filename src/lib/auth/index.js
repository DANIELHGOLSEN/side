import { getAccessToken } from "./accessToken";

export default async function auth() {
    const accessToken = getAccessToken()

    if (!accessToken) return null;

    const response = await fetch("http://localhost:4000/api/v1/users/me", {
        method: "GET",
        headers: {
            authorization: 'Bearer ' + accessToken
        },
        cache: "no-store"
    })

    
}