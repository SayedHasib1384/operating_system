import { create } from 'zustand'

const useWallpaper = create((set) => ({
    wallpaper: 'assets/images/lockscreen3.jpg',
    setWallpaper: (currentValue) => set((state) => ({wallpaper: currentValue})),
}))

export default useWallpaper