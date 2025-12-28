import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {useAuth} from '../contexts/AuthContext';
import LoginPage from '../pages/LoginPage';

const login=()=>{
    const [email,setEmail]=useState('');
    const [password,setPassword]=useState('');
    const[error,setError]=useState('');
    const navigate=useNavigate();
    const{login}=useAuth();
    const handleSubmit=(e)=>{
        e.preventDefault();
        if(!email || !password){
            setError("Both fields are required.");
            return;
        }
        if(!/\S+@\S+\.\S+/.test(email)){
            setError("Invalid email format.");
            return;
        }
        if(login(email,password)){
            navigate('/admin/');
        }
        else{
            setError("Login failed.");
        }
    };
    return(
        <div className="login-container">
            <form onSubmit={handleSubmit} className="login-form">
                <h2>Login</h2>
               <input type="email" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} />
               <input type="password" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} />
               {error && <p className="error-message">{error}</p>}
                <button type="submit">Login</button>
            </form>
        </div>
    );
}
export default login;