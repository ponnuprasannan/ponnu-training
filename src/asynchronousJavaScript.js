
export const BASE_URL = "https://jsonplaceholder.typicode.com";

export async function fetchJSON(path) {
    const response = await fetch(`${BASE_URL}${path}`);
    if(!response.ok){
        throw new Error(`Request failed: ${path} (status ${response.status})`); 
    }

      return response.json();

}
export default function logStep(message) {
  console.log(`[${new Date().toLocaleTimeString()}] ${message}`);
}
