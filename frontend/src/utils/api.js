// sending message to tho the back end and brings back an answer 

export const API_URL = import.meta.env.VITE_API_URL;

export async function apiRequest(path,{method='Get', body, token}={}){
    const res = await fetch(`${API_URL}${path}`,{
        method,
        headers:{
            'Content-Type' : 'application/json',
            ...API_URL(token && {Authorization: `Bearer ${token}`}),
        },
        body: body ? JSON.stringify(body) :undefined,
});

    const data= await res.json().catch(()=>({}));

    if (!res.ok) throw new Error (data.message || 'Something went Wrong');
    return data;
}