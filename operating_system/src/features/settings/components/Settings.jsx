import React, { useRef, useState } from "react"; 
import Modal from "react-modal";
import { FaArrowRight } from "react-icons/fa";
import { IoMdSettings } from "react-icons/io";
import { MdMonitor } from "react-icons/md";
import { FaHome } from "react-icons/fa";
import { FaWifi } from "react-icons/fa";
import { FaPalette } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { MdAccessTimeFilled } from "react-icons/md";
import { FaGamepad } from "react-icons/fa";
import { MdAccessibilityNew } from "react-icons/md";
import useSettings from "../../store/useSettings";
import Draggable from "react-draggable";
import useWallpaper from "../../store/useWallpaper";
import useUser from '../../store/setUser'

function Settings() {
  const {user} = useUser()
  const node = useRef();
  const { settings, setSettings } = useSettings();
 
  const images = [
    'assets/images/lockscreen1.png',
    'assets/images/lockscreen2.png',
    'assets/images/lockscreen3.jpg',
    'assets/images/background1.png',
    'assets/images/background2.png',
  ]

  const [activeMenu, setActiveMenu] = useState("Personalization");

  const {wallpaper, setWallpaper} = useWallpaper()

  const menuClick = (name) => {
    setActiveMenu(name);
  };

  return (
    <Modal
      isOpen={settings}
      ref={node}
      style={{
        content: {
          backgroundColor: "rgba(0,0,0,0)",
          border: "none",
          overflow: "hidden",
          width: "100vw",
          height: "100vh",
          left: 0,
          top: 0,
        },
        overlay: {
          backgroundColor: "rgba(0,0,0,0)",
        },
      }}
    >
      <Draggable nodeRef={node} handle=".header">
        <main
          ref={node}
          className="bg-[#1f1f1f] backdrop-blur-xl rounded-xl overflow-hidden w-[1300px] h-[650px] shadow-2xl border border-[#3a3a3a] text-gray-200"
        >
          <header className="h-12 bg-[#2b2b2b] flex items-center justify-between px-3 header border-b border-[#3a3a3a]">
            <div className="flex gap-2 items-center">
              <div
                onClick={() => {
                  setSettings(false);
                }}
                className="bg-red-500 rounded-full w-5 h-5"
              ></div>
              <div className="bg-yellow-500 rounded-full w-5 h-5"></div>
              <div className="bg-green-500 rounded-full w-5 h-5"></div>
            </div>
            <input
              type="search"
              placeholder="Find a setting"
              className="bg-[#3b3b3b] text-gray-200 ml-4 w-80 p-1.5 px-3 rounded-lg text-sm outline-none"
            />
          </header>

          <section className="flex h-[calc(100%-48px)]">
            <div className="w-1/5 bg-[#1c1c1c] border-r border-[#333] p-4 flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gray-500 rounded-full">
                  <img
                    src="assets/images/user.png"
                    className="h-full w-full object-fill rounded-full"
                    alt=""
                  />
                </div>
                <div>
                  <h2 className="text-md font-semibold">{user.username}</h2>
                  <p className="text-xs text-gray-400">Admin</p>
                </div>
              </div>

              <div className="mt-3 flex flex-col gap-2 text-sm">
            

                <p
                  onClick={() => {
                    menuClick("Home")
                  }}
                  className={`flex items-center gap-2 p-2 rounded cursor-pointer 
                    ${
                      activeMenu == "Home"
                        ? "bg-[#3f3f3f]"
                        : "hover:bg-[#2e2e2e]"
                    }
                  `}
                >
                  <FaHome
                    color={activeMenu == "Home" ? "#FF8A80" : "#E57373"}
                    size={20}
                  />
                  Home
                </p>

                <p
                  onClick={() => {
                     menuClick("System")
                  }}
                  className={`flex items-center gap-2 p-2 rounded cursor-pointer 
                    ${
                      activeMenu == "System"
                        ? "bg-[#3f3f3f]"
                        : "hover:bg-[#2e2e2e]"
                    }
                  `}
                >
                  <MdMonitor
                    color={activeMenu == "System" ? "#90CAF9" : "#64B5F6"}
                    size={20}
                  />
                  System
                </p>

                <p
                  onClick={() => {
                    menuClick("Network")
                  }}
                  className={`flex items-center gap-2 p-2 rounded cursor-pointer 
                    ${
                      activeMenu == "Network"
                        ? "bg-[#3f3f3f]"
                        : "hover:bg-[#2e2e2e]"
                    }
                  `}
                >
                  <FaWifi
                    color={activeMenu == "Network" ? "#81D4FA" : "#4FC3F7"}
                    size={20}
                  />
                  Network & internet
                </p>

                <p
                  onClick={() => {
                    menuClick("Personalization")
                  }}
                  className={`flex items-center gap-2 p-2 rounded cursor-pointer 
                    ${
                      activeMenu == "Personalization"
                        ? "bg-[#3f3f3f]"
                        : "hover:bg-[#2e2e2e]"
                    }
                  `}
                >
                  <FaPalette
                    color={
                      activeMenu == "Personalization" ? "#F8BBD0" : "#F48FB1"
                    }
                    size={20}
                  />
                  Personalization
                </p>

                <p
                  onClick={() => {
                    menuClick("Apps")
                  }}
                  className={`flex items-center gap-2 p-2 rounded cursor-pointer 
                    ${
                      activeMenu == "Apps"
                        ? "bg-[#3f3f3f]"
                        : "hover:bg-[#2e2e2e]"
                    }
                  `}
                >
                  <IoMdSettings
                    color={activeMenu == "Apps" ? "white" : "gray"}
                    size={20}
                  />
                  Apps
                </p>

                <p
                  onClick={() => {
                     menuClick("Accounts")
                  }}
                  className={`flex items-center gap-2 p-2 rounded cursor-pointer 
                    ${
                      activeMenu == "Accounts"
                        ? "bg-[#3f3f3f]"
                        : "hover:bg-[#2e2e2e]"
                    }
                  `}
                >
                  <FaUser
                    color={activeMenu == "Accounts" ? "#B39DDB" : "#9575CD"}
                    size={20}
                  />
                  Accounts
                </p>

                <p
                  onClick={() => {
                    menuClick("Time")
                  }}
                  className={`flex items-center gap-2 p-2 rounded cursor-pointer 
                    ${
                      activeMenu == "Time"
                        ? "bg-[#3f3f3f]"
                        : "hover:bg-[#2e2e2e]"
                    }
                  `}
                >
                  <MdAccessTimeFilled
                    color={activeMenu == "Time" ? "#FFE082" : "#FFD54F"}
                    size={20}
                  />
                  Time & language
                </p>

                <p
                  onClick={() => {
                    menuClick("Gaming")
                  }}
                  className={`flex items-center gap-2 p-2 rounded cursor-pointer 
                    ${
                      activeMenu == "Gaming"
                        ? "bg-[#3f3f3f]"
                        : "hover:bg-[#2e2e2e]"
                    }
                  `}
                >
                  <FaGamepad
                    color={activeMenu == "Gaming" ? "#B388FF" : "#7E57C2"}
                    size={20}
                  />
                  Gaming
                </p>

                <p
                  onClick={() => {
                    menuClick("Accessibility")
                  }}
                  className={`flex items-center gap-2 p-2 rounded cursor-pointer 
                    ${
                      activeMenu == "Accessibility"
                        ? "bg-[#3f3f3f]"
                        : "hover:bg-[#2e2e2e]"
                    }
                  `}
                >
                  <MdAccessibilityNew
                    color={activeMenu == "Accessibility" ? "white" : "#CFD8DC"}
                    size={20}
                  />
                  Accessibility
                </p>
              </div>
            </div>

            <div className="w-4/5 p-6 overflow-y-auto">
              <h1 className="text-2xl font-semibold mb-4">Personalization</h1>

              <div className="flex gap-5">
                <div className="w-80 h-44 bg-[#333] rounded-xl">
                  <img
                    src={wallpaper}
                    className="object-fill h-full w-full rounded-xl"
                    alt=""
                  />
                </div>

                <div className="grid grid-cols-3 ml-10 gap-3">
                  {images.map((background) => (
                     <div className="w-24 h-16  rounded-xl cursor-pointer" onClick={() => {
                      setWallpaper(background)
                     }}>
                    <img
                      src={background}
                      className="object-fill bg-cover rounded-2xl w-full h-full "
                      alt=""
                    />
                  </div>
                  ))}
                 
                 
                </div>
              </div>

              <div className="mt-6 flex  flex-col gap-3">
                <div className="bg-[#2b2b2b] p-4 rounded-lg flex items-center justify-between cursor-pointer hover:bg-[#343434]">
                  <p>Background</p>
                  <span>
                    <FaArrowRight />
                  </span>
                </div>

                <div className="bg-[#2b2b2b] p-4 rounded-lg flex items-center justify-between cursor-pointer hover:bg-[#343434]">
                  <p>Colors</p>
                  <span>
                    <FaArrowRight />
                  </span>
                </div>

                <div className="bg-[#2b2b2b] p-4 rounded-lg flex items-center justify-between cursor-pointer hover:bg-[#343434]">
                  <p>Themes</p>
                  <span>
                    <FaArrowRight />
                  </span>
                </div>

                <div className="bg-[#2b2b2b] p-4 rounded-lg flex items-center justify-between cursor-pointer hover:bg-[#343434]">
                  <p>Lock screen</p>
                  <span>
                    <FaArrowRight />
                  </span>
                </div>
              </div>
            </div>
          </section>
        </main>
      </Draggable>
    </Modal>
  );
}

export default Settings;
