import React from 'react';
import Category from '../components/Category';
import { CiLocationOn } from "react-icons/ci";
import { IoMailOutline } from "react-icons/io5";
import { MdOutlinePhoneInTalk } from "react-icons/md";

const ContactUs = () => {
  return (
    <div className="w-full">
      <Category />
      <div className="container mx-auto px-6 py-6 mt-1">
        <h1 className="font-semibold text-4xl">Contact Us</h1>
        <p className='mt-3 text-xl'>Have questions or need assistance?</p>
        
      </div>
      <div className="bg-gray-100 rounded-xl shadow-lg p-10 max-w-4xl mx-auto flex justify-center items-center">
        <div className="flex flex-col md:flex-row justify-center items-center gap-25">
          {/* Location */}
          <div className="flex flex-col items-center text-center">
            <CiLocationOn className="text-4xl text-blue-600 mb-2" />
            <p className="text-lg font-medium text-gray-700">123 Main Street, City</p>
          </div>

          {/* Email */}
          <div className="flex flex-col items-center text-center">
            <IoMailOutline className="text-4xl text-blue-600 mb-2" />
            <p className="text-lg font-medium text-gray-700">support@nexpick.com</p>
          </div>

          {/* Telephone */}
          <div className="flex flex-col items-center text-center">
            <MdOutlinePhoneInTalk className="text-4xl text-blue-600 mb-2" />
            <p className="text-lg font-medium text-gray-700">+1 234 567 890</p>
          </div>
        </div>
      </div>

     <div className='container mx-auto p-10 max-w-4xl flex justify-center items-center flex-col'>
  <p className="text-xl mb-6 text-center">Feel free to enquire or message</p>
  <form className='flex flex-col gap-4 w-150'>
    {/* Name */}
    <div > 
      <input
        type="text"
        placeholder="Your Name"
        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Email */}
    <div > 
      <input
        type="email"
        placeholder="Your Email"
        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Subject */}
    <div > 
      <input
        type="text"
        placeholder="Subject"
        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    {/* Message */}
    <div > 
      <textarea
        rows="5"
        placeholder="Your Message"
        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
      ></textarea>
    </div>
    <div className='w-full flex justify-center mt-4'>
  <button
    type="submit"
    className="bg-blue-600 text-white font-semibold rounded-lg py-3 w-full md:w-1/2 hover:bg-blue-700 transition-colors"
  >
    Submit
  </button>
</div>

  </form>
</div>


       
</div>
        

    
   
  );
};
     
  

export default ContactUs;
