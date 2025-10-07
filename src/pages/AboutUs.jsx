import React from 'react'
import bgImg from '../assets/aboutus.jpg'

const AboutUs = () => {
  return (
    <div className="container mx-auto px-8 py-8 mt-5">
      <div className="flex justify-center items-center">
          <img
            src={bgImg}
            alt="About Us"
            className=" shadow-lg max-w-250 h-150 rounded-2xl"
          />
        </div>
           
      <div className='container mx-auto px-8 py-8 mt-1 max-w-250'>
         <h2 className="text-3xl font-semibold mb-4 text-center">Our Story</h2>
         <p className="text-gray-700 mb-4">
          Welcome to NEXTPICK! We started with a vision to provide the best quality
          products to our customers. Our journey began in 2020, and we have grown
          steadily thanks to your support.
        </p>
        <h4 className="text-xl text-gray-600 mb-4 ">Our Mission </h4>
        <p className="text-gray-700 mb-4">
            Our team is dedicated to innovation, reliability, and exceptional customer
          service. We believe in making your shopping experience seamless and enjoyable.
          Our mission is to connect people with quality products that enrich their lives.
            We strive to build an e-commerce ecosystem where trust and innovation meet,
            ensuring a seamless and delightful experience for every customer.
        </p>
         <h4 className="text-xl text-gray-600 mb-4 ">Our Commitment </h4>
         <p className="text-gray-700 mb-4">
            We are committed to excellence in service, sustainability, and integrity.
            Our customers are at the heart of everything we do, and we continue to
            improve our products, policies, and practices to make a positive impact
            in the digital world.Stay tuned for our latest updates, blogs, and product releases. We’re
          committed to bringing you value and quality in every interaction.

         </p>



      </div>
        </div>
 
  )
}

export default AboutUs
