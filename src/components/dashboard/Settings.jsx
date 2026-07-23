import React from 'react'

export default function Settings() {
  return (
    <div className="w-full max-w-2xl bg-white border text-center border-gray-200 rounded-2xl p-10 shadow-sm mx-30 ">

      {/* Title */}
      <div className="flex items-center gap-3 mb-6">

        <span className="text-2xl text-green-600">
          ⚙
        </span>

        <h2 className="text-2xl font-bold  text-black">
          System Settings
        </h2>

      </div>

      {/* Description */}
      <p className="text-gray-400">
        Configure your profile security preference keys here.
      </p>

    </div>
  )
}