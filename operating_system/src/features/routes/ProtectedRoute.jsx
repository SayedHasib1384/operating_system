import React from 'react'
import useUser from '../store/setUser'

function ProtectedRoute({element}) {
    const {user} = useUser()

    if (user.id){
        return element
    }else {
        // return <LoginPage />
        return element
    }
}

export default ProtectedRoute