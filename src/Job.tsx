import React from 'react';

// Define the shape of the props for the Job component
export interface JobProps {
    salary: number;
    name: string;
    company: string;
    position: string;
}

// The Job component receives props and renders the job details
const Job = (props: JobProps) => {
    return (
        <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px' }}>
            <h1>{props.name}</h1>
            <h2>{props.salary}</h2>
            <h3>{props.company}</h3>
            <h4>{props.position}</h4>
        </div>
    );
}

export default Job;
