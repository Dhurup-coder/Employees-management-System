import React, { useEffect, useRef } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

function Logout() {

    const navigate = useNavigate()
    const ran = useRef(false)
    useEffect(() => {
        if (ran.current) return
        ran.current = true

        localStorage.removeItem("user")
        toast.success("Logout successfully!")
        navigate("/")
     
    }, [navigate])

    return null
}

export default Logout


