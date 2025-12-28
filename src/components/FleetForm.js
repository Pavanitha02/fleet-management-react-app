import { useState,useContext } from "react";
import { FleetContext } from "../FleetContext";
const FleetForm = () => {
    const { fleet, setFleet } = useContext(FleetContext);
    const [vehicleNum, setVehicleNum] = useState("");
    const [driverName, setDriverName] = useState("");
    const [status, setStatus] = useState("active");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (vehicleNum.trim() === "" || driverName.trim() === "") {
            alert("Please fill in all fields.");
            return;
        }
        if(fleet.length>=20){
            alert("Fleet limit reached.");
            return;
        }
        const newVehicle = {
            id: Date.now(),
            vehicleNum: vehicleNum.trim(),  
            driverName: driverName.trim() || 'Unassigned',
            status};
        setFleet([...fleet, newVehicle]);
        setVehicleNum("");
        setDriverName("");
    };
    return (
        <form onSubmit={handleSubmit} className="fleet-form">
            <h3>Add Fleet</h3>
            <input
                placeholder="vehicle number"
                value={vehicleNum}
                onChange={(e) => setDriverName(e.target.value)}
                />
                <input 
                placeholder="Driver Name"
                value={driverName}
                onChange={(e) => setDriverName(e.target.value)}
                />
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option value="available">available</option>
                    <option value="busy">unavailable</option>