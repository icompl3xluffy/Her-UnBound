import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home(){
    const {user} =useAuth();

    return(
        <main>
            <p className ="welcome"


        </main>
    )


}