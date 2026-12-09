import {useState , useEffect , useCallback} from 'react';
import {apiRequest} from '../utils/api';
import {useAuth} from '../context/AuthContext';

export default function useFetch(path){
const {token} =useAuth()
const[data, setData] =useState(null);
const[loading, setLoading] =useState(true);
const[error, setError] =useState('')

const load = useCallback(async()=>{
    setLoading(true);
    setError('');
    try{
        setData (await apiRequest (path, {token}));
    }catch (err) {
        setError(err.message);
    }
    finally{
        setLoading(false);
    }




    }, [path,token]);
    useEffect(()=>{
        if (path) load();
    }, [load,path]);

    return {data , loading, error, refetch:load};

    }