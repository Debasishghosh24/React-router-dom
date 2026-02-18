import React from 'react'
import { useState } from 'react'

import kanyashree2 from '../assets/kanyashree2.png'

const Contact = () => {

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    address: '',
    district: '',
    Aadhar: '',
    BankAccount: '',
    IFSCCode: '',
    password: '',
    confirmPassword: ''
  })

  const [error, setError] = useState({})

  const handleChange = (e) => {
    const {name, value} = e.target
    setFormData({...formData, [name]: value})
  }

  const validate = () => {
    let newErrors = {};

    if(!formData.fullName) {
      newErrors.fullName = "Full Name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    }

    if (!formData.mobile) {
      newErrors.mobile = "Mobile number is required";
    }

    if(!formData.address) {
      newErrors.address = "Enter Your valid Address";
    }

    if(formData.Aadhar.length !=12){
       newErrors.Aadhar = "Aadhar no must be 12 digit";
    }

    if(!formData.BankAccount) {
      newErrors.BankAccount = "Bank Account Must Be Valid";
    }
    if(!formData.IFSCCode) {
      newErrors.IFSCCode = "IFSC Code must be valid"
    }

    if(!formData.password) {
      newErrors.password = "Password required"
    }

    if(formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "passwords do not match"
    }
    


    return newErrors


  }


    const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setError(validationErrors);
    } else {
      console.log("Form Submitted:", formData);
      alert("Registration Successful ");
    }
  };



  return (
    <>
      <div className='min-h-screen pt-28'>

        <div className='w-full h-[350px] pt-5'>
          <img src={kanyashree2}
            alt="kanyashree"
            className='w-full h-full object-fill rounded-2xl' />
        </div>

        <div className='px-8 pt-13 text-justify text-black'>
          <p> West Bengal has an adolescent (10-19 years) population of 1.73 Crores, out of which 48.11% are girls. At this period of adolescence, child marriage and trafficking are issues of major social concern which adversely affect the education, health, nutritional status, growth and development of girls. In this context KanyashreePrakalpa is an innovative scheme of the Government of West Bengal with the power of creating an enabling environment to elevate the education, health and nutrition status of women and children throughout the State.
            <br />
            <br />
            The scheme aims at improving the status and well being of girl child in various ways. It discourages early marriage of girls to ensure compliance with the legal provisions pertaining to the minimum age at marriage. It encourages education of girl children in Secondary and Higher Secondary classes and those undergoing vocational training or sports training through scholarships. It helps in reducing the incidence of dropouts, especially amongst girls from poor families. The project improves IMR and MMR by delaying the age of marriage and consequently increasing the median age of first birth. It eradicates under nutrition and malnutrition of girl child. It prevents trafficking and exploitation of the girl child.</p>
        </div>

        <h1 className='text-4xl text-blue-400 font-bold mt-10 text-center'>Please fill this kanyashree from :</h1>
      
        <div className='flex justify-center text-black mt-32 pb-20'>
          <form onSubmit={handleSubmit}
          className=' bg-gray-400 border-2 shadow-xl rounded-xl p-10 w-[600px]'>

            <h2 className='text-2xl font-bold text-center mb-8 text-teal-600'>Registration Form</h2>
            <input
            type="text"
            name="fullName"
            placeholder='Enter Your Full Name'
            onChange={handleChange}
            className='w-full border p-3 rounded mb-2'
            />
            <p className='text-red-500 text-sm mb-4'>{error.fullName}</p>

            <input 
            type="email"
            name="email"
            placeholder='Enter your Email Address'
            value={formData.email}
            onChange={handleChange}
            className='w-full border p-3 rounded mb-2'
            />
            <p className='text-red-500 text-sm mb-4'>{error.email}</p>
            
            <input
            type="number"
            name="mobile"
            placeholder='Enter your phone Number'
            value={formData.mobile}
            onChange={handleChange}
            className='w-full border p-3 rounded mb-2'


            />
            <p className='text-red-500 text-sm mb-4'>{error.mobile}</p>

           <textarea 
           name="address"
           placeholder='Enter Your Address'
           value={formData.address}
           onChange={handleChange}
           className='w-full border p-3 rounded mb-4'/>

           <input 
           type='text'
           name="Aadhar"
           placeholder='Enter Your Aadhar No '
           value={formData.Aadhar}
           onChange={handleChange}
           className='w-full border p-3 rounded mb-4'
           />
           <p className='text-red-500 text-sm mb-4'>{error.Aadhar}</p>
          
          <div className='flex gap-5'>
          <input
          type='text'
          name="BankAccount"
          placeholder='Enter Your Bank Account Number'
          value={formData.BankAccount}
          onChange={handleChange}
          className='w-70 border p-3 rounded mb-4'/>

          <input
          type='Number'
          name="IFSC code"
          placeholder='Enter Your IFSC code'
          value={formData.IFSCCode}
          onChange={handleChange}
          className='w-55 border p-3 rounded mb-4'/>



          </div>

           <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border p-3 rounded mb-2"
            />
            <p className="text-red-500 text-sm mb-4">{error.password}</p>

           <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full border p-3 rounded mb-2"
            />
            <p className="text-red-500 text-sm mb-4">{error.confirmPassword}</p> 

            <button type="submit"
            className='w-full bg-teal-600 text-white py-3 rounded hover:bg-teal-700 transition'
            >Register</button>





          </form>
        </div>

      </div>
    </>
  )
}

export default Contact
