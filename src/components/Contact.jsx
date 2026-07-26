import React from 'react'
import Footer from "../components/Footer";

import email from "../assets/image/mailicon.ico"
import phone from "../assets/image/phoneicon.ico"
import location from "../assets/image/locationicon.ico";


export default function Contact() {
  return (
    <div className="mt-40 w-screen" >
      <section className="pb-10">
        
        <div className="border-1 py-10 rounded-xl mx-20 bg-gradient-to-r from-green-900 to-green-500 shadow-2xl">
          <div className="pb-8">
          <h1 className="text-3xl text-white text-center font-semibold">
            Contact Our Support Team
          </h1>
          <p className="text-gray-300 text-center">Have any queries or feedback? Drop us a message and our team will reply within 24 hours.</p>
        </div>
          <div className=" flex justify-center  gap-5 ">
            <div>
                <div className="  card card-border w-96 border-1 rounded-xl text-center shadow py-5 mb-18 bg-black ">
                  <div className="card-body text-white">
                    <div className="flex items-center ml-25">
                      <img className="w-7 h-7 my-2 mx-5 rounded-full" src={email} alt="Location" />
                      <h2 className="card-title  font-bold">Email Us</h2>
                    </div>
                    <p  className="text-gray-300">quaium827@gmail.com</p>
                    
                  </div>
                </div>
                <div  className="card card-border w-96 border-1 rounded-xl text-center shadow py-5 mb-17  bg-black  ">
                  <div className="card-body text-white">
                    <div className="flex items-center  ml-19">
                      <img className="w-7 h-7 my-2 mx-5 rounded-full" src={phone} alt="Location" />
                      <h2 className="card-title  font-bold">Call Support</h2>
                    </div>
                    <p className="text-gray-300">018XXXXXXXX<br/> Mon-Fri-09.00AM-06.00PM</p>
                    
                  </div>
                </div>
                <div  className="card card-border  w-96 border-1 rounded-xl text-center shadow py-5  bg-black ">
                  <div className="card-body text-white">
                    <div className="flex items-center ml-19">
                      <img className="w-7 h-7 my-2 mx-5 rounded-full" src={location} alt="Location" />
                      <h2 className="card-title  font-bold">Headquarters</h2>
                    </div>
                    <p className="text-gray-300">Puran Dhaka Gandariya-1204</p>
                    
                  </div>
                </div>

            </div>
            <div>

            </div>
            <div>
              <div className="w-[600px] mx-auto  border border-slate-700 rounded-3xl p-8 text-white  bg-black ">

                {/* Full Name */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold  mb-2">
                    FULL NAME
                  </label>

                  <input
                    type="text"
                    placeholder="Username"
                    className="w-full bg-transparent border border-slate-700
                              rounded-xl px-4 py-3 
                              placeholder-slate-400 outline-none
                              focus:border-purple-500"
                  />
                </div>


                {/* Email */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold  mb-2">
                    EMAIL ADDRESS
                  </label>

                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full bg-transparent border border-slate-700
                              rounded-xl px-4 py-3 
                              placeholder-slate-400 outline-none
                              focus:border-purple-500"
                  />
                </div>


                {/* Message */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold  mb-2">
                    YOUR MESSAGE
                  </label>

                  <textarea
                    placeholder="Type your query here..."
                    rows="4"
                    className="w-full bg-transparent border border-slate-700
                              rounded-xl px-4 py-3 
                              placeholder-slate-400 outline-none
                              resize-none focus:border-purple-500"
                  ></textarea>
                </div>


                {/* Button */}
                <button
                  className="w-full py-3 rounded-xl text-white font-semibold
                            bg-gradient-to-r from-green-700 to-green-300
                            hover:opacity-90 transition"
                >
                  Send Message
                </button>

              </div>
            </div>
          </div>
          </div>
      </section>
      <Footer />
    </div>
  )
}
