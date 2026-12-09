import {useAuth} from '../context/AuthContext';

export default function Dashboard(){
     const {user, logout} =useAuth();

     return (
        <main>
            <h1>Welome Back, {user.username}</h1>
            <button onClick={logout}>Log Out</button>
        </main>
     );
}
