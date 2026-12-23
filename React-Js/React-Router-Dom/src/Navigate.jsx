import React from 'react'
import { useNavigate } from 'react-router-dom'


const Navigate = () => {
    let navigate = useNavigate()

    return (
        <div className="navigate">
            <button onClick={() => navigate('/')}>Return To Home</button>
            <button onClick={() => navigate(-1)}>Back</button>
            <button onClick={() => navigate(1)}>Next</button>
        </div>
    )
}

export default Navigate