import { apiUrl } from "./config.js";

export async function scanNisn(nisn) {
    try {
        const url = apiUrl + encodeURIComponent(nisn);
        const response = await fetch(url);
        return await response.json();
    } catch(e) {
        console.error(e);
        return {student: undefined, status: "error"};
    }
}