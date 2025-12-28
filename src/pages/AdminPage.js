import {useState,useEffect,useMemo,useCallback,lazy,createContext, Suspense} from 'react';
import {useNavigate} from 'react-router-dom';
import {useAuth} from '../contexts/AuthContext';
import Sidebar from '../components/Sidebar';
import FleetCard from '../components/FleetCard';
FleetContext.displayName = 'FleetContext';

const AdminPage=()=> {
    const [fleet,setFleet]=useState([]);
    const {logout}=useAuth();
    const navigate=useNavigate();

    useEffect(()=>{
        const saved=localStorage.getItem('fleet');
        if(saved){
            setFleet(JSON.parse(saved));
        },[]);
    useEffect(()=>{
        localStorage.setItem('fleet',JSON.stringify(fleet));
    },[fleet]);
    const optimizedFleet=useMemo(()=>fleet,[fleet]);
    const handleUpdate=useCallback((id,newDriver)=>{
        setFleet(prevFleet=>prevFleet.map(vehicle=>vehicle.id===id?{...vehicle,driver:newDriver}:vehicle));
    },[]);
    return (
        <FleetContext.Provider value={{fleet,setFleet}}>
            <div className="admin-dashboard">
                <header>
                    <h1>Admin Dashboard</h1>
                    <button onClick={()=>{
                        logout();
                        navigate('/login');
                    }}>Logout</button>
                </header>
                <div className="dashboard-content">
                    <Sidebar />
                    <main className="main-content">
                       {fleet.lenght===0?(<p>No fleet data.Add vehicles from sidebar. </p>):(
                        <Suspense fallback={<div>Loading fleet cards...</div>}> 
                        <div className="fleet-grid">
                            {optimizedFleet.map(vehicle=>(
                                <FleetCard key={vehicle.id} vehicle={vehicle} onUpdateDriver={handleUpdate} on Delete={handleDelete} />
                            ))}
                        </div>
                        </Suspense>
                       )}
                    </main>
                    </div>
            </div>
        </FleetContext.Provider>
    );
};
export default AdminPage;
