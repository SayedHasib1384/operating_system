import { create } from 'zustand'

    const users = [
        {
            id:1,
           username: 'Sayed Hasib',
           position: 'Admin',
           password: 'admin1234',
           profilePic: 'assets/images/background1.png',
        },
        {
            id:2,
           username: 'Hamid',
           position: 'Admin',
           password: 'admin4321',
           profilePic: 'assets/images/background2.png',
        },
    ] 

const useAuthUsers = create((set) => ({
    authUsers:users,
    SetAuthUsers: (currentValue) => set((state) => ({authUsers: currentValue})),
}))

export default useAuthUsers