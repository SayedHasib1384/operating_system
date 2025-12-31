import React from 'react'

function ApplicationsHeader({onClose}) {
  return (
     <header className="h-10 bg-[#2b2b2b] flex items-center justify-between px-3 header border-b border-[#3a3a3a]">
            <div className="flex gap-2 items-center">
              <div
                onClick={() => {
                  onClose(false);
                }}
                className="bg-red-500 rounded-full w-5 h-5"
              ></div>
              <div className="bg-yellow-500 rounded-full w-5 h-5"></div>
              <div className="bg-green-500 rounded-full w-5 h-5"></div>
            </div>
       
          </header>
  )
}

export default ApplicationsHeader