import React from 'react'
import Link from 'next/link';
const NotFound = () => {
    return (
        <div style={{ textAlign: 'center', padding: '50px' }}>
            <h2>404 - Page Not Found</h2>
            <p>Could not find the requested resource.</p>
            <Link href="/">Return Home</Link>
        </div>
    )
}

export default NotFound