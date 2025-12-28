import {memo} from 'react';

const FleetCard=memo(({vehicle,onUpdate,onDelete})=> {
    const handleUpdate=()=>{
        const newDriver=prompt("Enter new driver name:",vehicle.driverName);
        if(newDriver && newDriver.trim()){
            onUpdate(vehicle.id,newDriver.trim());
        }
    };
    return(
        <div className="fleet-card">
            <h4>{vehicle.vehicleNum}</h4>
            <p>Driver:{vehicle.driverName}  </p>
            <span className={`status $ {vehicle.status}`}>{vehicle.status.toUppercase()}</span>
            <div className="card-actions">
                <button onClick={handleUpdate}>Update Driver</button>
                <button onClick={()=>onDelete(vehicle.id)}>Delete</button>
            </div>
        </div>
    );
});
FleetCard.displayName='FleetCard';
export default FleetCard;