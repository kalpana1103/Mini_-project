import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'

const About_Us = () => {
  return (
    <div>
 <Navbar/>
  {/* Mission Statement */}
      <p className="text-2xl md:text-4xl lg:text-5xl py-5 bg-slate-500 text-white text-center leading-relaxed">
        Our mission is to elevate the quality of life for the urban consumer with <br />
        unparalleled convenience. Convenience is what makes us tick. It's what makes us get out of bed and say, <br />
        "Let's do this."
      </p>

<div className=' flex '>
{/* Image Section */}
      <div className="flex flex-col md:flex-row">
        <img
          src="https://wallpapercave.com/wp/wp8173846.jpg"
          alt="Food delivery"
          className="w-full md:w-1/2 object-cover"
        />
        <img
          src="https://i.pinimg.com/originals/67/40/54/6740543760500e79bedcca975328db28.jpg"
          alt="Restaurant partners"
          className="w-full md:w-1/2 object-cover"
        />
      </div>

</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-center mt-10 mb-10 px-10" >
 <div className="bg-orange-100 p-6 rounded-xl shadow-md">
          <h3 className="text-3xl font-bold text-orange-500">15000+</h3>
          <p className="text-lg">Restaurant Partners</p>
        </div>
         <div className="bg-orange-100 p-6 rounded-xl shadow-md">
          <h3 className="text-3xl font-bold text-orange-500">5000+</h3>
          <p className="text-lg">Employees Nationwide</p>
        </div>
         <div className="bg-orange-100 p-6 rounded-xl shadow-md">
          <h3 className="text-3xl font-bold text-orange-500">25000+</h3>
          <p className="text-lg">Delivery Executives</p>

        </div>
           <div className="bg-orange-100 p-6 rounded-xl shadow-md">
          <h3 className="text-3xl font-bold text-orange-500">300+</h3>
          <p className="text-lg">Cities PAN India</p>
        </div>
</div>

<Footer/>
    </div>
  )
}

export default About_Us
