import { apiUrl } from "./config.js";

export async function scanNisn(nisn) {
    try {
        const url = apiUrl + encodeURIComponent(nisn);
        const response = (await fetch(url)).json()
        return response;
    } catch(e) {
        console.error(e);
        return {student: undefined, status: "error"};
    }
}