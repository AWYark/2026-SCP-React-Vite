import React from 'react';
import { useParams } from "react-router";
import { scps } from "./SCPs.js";

export default function SCPDetails() {
    const { scp_id } = useParams();

    const scp = scps.find(scp => scp.scp_id === scp_id);

    if (!scp) {
        return <div className='container mt-4'>SCP not found</div>;
    }

    return (
        <div className='container mt-4'>
            <div className='card shadow'>
                <div className='card-body'>
                    <h1 className='card title'>{scp.name}</h1>
                    <h5 className='card-subtitle mb-2 text-muted'>{scp.scp_id}</h5>
                    <p className='mt-3'><strong>Object Class:</strong> {scp.object_class}</p>
                    <p><strong>Description:</strong> {scp.description}</p>
                    <p><strong>Containment Procedures:</strong> {scp.containment_procedures}</p>
                </div>
            </div>
        </div>
    );
}