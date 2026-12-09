import {Navigate} from "react-router-dom"
import{useAuth} from '../contect/AuthContext';

export default function ProtectedRoute({children }) {
    const {user,loading}= useAuth();

    if (loading) return<p>Loadig...</p>

    if (!user)return <Navigate to= "/login"replace/>
    
}