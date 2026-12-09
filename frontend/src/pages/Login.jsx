import {useState} from 'react';
import {useNavigate, Link} from 'react-router-dom';
import { useAuth} from'../context/AuthContext';

export default function Login(){
    const {login}= useAuth();
    const navigate=useNavigate()

    const [email, setEmail]=useState("")
    const [password, setPassword]=useState("")
    const [error, setError]=useState("")
    const [submitting, setSubmitting]=useState(false)

        const handleSubmit=async(e)=>{
            e.preventDefault();
            setError('');
            setSubmitting(true);
            try{
                await login(email, password);
                navigate('/');
            } catch (err){
                setError(err.message);
            }finally {
                setSubmitting(false)
            }
        };

        

    return(
        <main className="auth-page">
            <h1>Welcome Back Love!!</h1>
            <h2>"Come As You Are ~ Leave UnBound"</h2>

            <h3>Login</h3>

            <form className="auth-form" onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="error" role="alert">{error}</p>}

        <button type="submit" disabled={submitting}>
          {submitting ? 'Logging in...' : 'Log in'}
        </button>
      </form>

      <p>
        Grow with Us <Link to="/register">Create an account</Link>
      </p>
    </main>
  );
}