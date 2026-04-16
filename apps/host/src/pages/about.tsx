import React from 'react';
import dynamic from "next/dynamic";

// Remote components are loaded dynamically to avoid SSR issues with federation
const RemoteButton = dynamic(
    () => import('remote1/Button').catch(() => () => <div>Remote unavailable</div>),
    { ssr: false }
);

const About = () => {
    return (
        <div>
            This page About with Remote Button
            <RemoteButton />
        </div>
    );
};

export default About;