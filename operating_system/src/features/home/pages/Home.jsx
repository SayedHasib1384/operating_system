import React, { useState } from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Widgets from '../components/Widgets'
import Taskbar from '../components/Taskbar'
import StartMenu from '../../start/components/StartMenu'
import Desktop from '../../desktop/components/Desktop'
import Settings from '../../settings/components/Settings'
import MoviePlayer from '../../application/components/MoviePlayer'
import useWallpaper from '../../store/useWallpaper'

function Home() {
    const [startMenu, setStartMenu] = useState(false)
    const {wallpaper} = useWallpaper()
    return (
        <>
        <main className='h-screen bg-cover' style={{
            backgroundImage: `url(${wallpaper})`
        }}>
            <Header />
            <main className='p-10 h-21/22 w-full flex justify-between'>
                <Hero />
                <Widgets />
            </main>
            <section className='h-2/28 fixed flex justify-center bottom-0 w-full'>
                <Taskbar setStartMenu={setStartMenu} />
            </section>
        </main>
        <StartMenu setStartMenu={setStartMenu} startMenu={startMenu}/>
        <Desktop />
        <Settings />
        <MoviePlayer />
        </>
    )
}

export default Home