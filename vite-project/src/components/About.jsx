import { useState } from 'react'

import YUVA from '../assets/yuva.png'



const About = () => {

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    mobile: '',
    gender: '',
    address: '',
    district: '',
    password: '',
    confirmPassword: ''
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const validate = () => {
    let newErrors = {}

    if (!formData.fullName) newErrors.fullName = "Full Name is required"
    if (!formData.email.includes("@")) newErrors.email = "Valid email required"
    if (formData.mobile.length !== 10) newErrors.mobile = "Mobile must be 10 digits"
    if (!formData.gender) newErrors.gender = "Select gender"
    if (!formData.password) newErrors.password = "Password required"
    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match"

    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
    } else {
      alert("Registration Successful ")
      console.log(formData)
    }
  }


  return (
    <>
      <div className=' min-h-screen pt-28'>
        <div className='w-full h-[350px] pt-5 '>
          <img src={YUVA}
            alt="yuva"
            className='w-full h-full object-fill rounded-2xl' />
        </div>

        <h1 className='text-4xl text-amber-200 font-bold mt-10 text-center'>Please fill This Form:</h1>

        

        <div className="flex justify-center mt-32 pb-20 ">
          <form
            onSubmit={handleSubmit}
            className=" bg-gray-400 border-2 shadow-xl rounded-xl p-10 w-[600px]"
          >
            <h2 className="text-2xl font-bold text-center mb-8 text-teal-600">
              Citizen Registration Form
            </h2>

            {/* Full Name */}
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full border p-3 rounded mb-2"
            />
            <p className="text-red-500 text-sm mb-4">{errors.fullName}</p>

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full border p-3 rounded mb-2"
            />
            <p className="text-red-500 text-sm mb-4">{errors.email}</p>

            {/* Mobile */}
            <input
              type="text"
              name="mobile"
              placeholder="Mobile Number"
              value={formData.mobile}
              onChange={handleChange}
              className="w-full border p-3 rounded mb-2"
            />
            <p className="text-red-500 text-sm mb-4">{errors.mobile}</p>

            {/* Gender */}
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full border p-3 rounded mb-2"
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            <p className="text-red-500 text-sm mb-4">{errors.gender}</p>

            {/* Address */}
            <textarea
              name="address"
              placeholder="Address"
              value={formData.address}
              onChange={handleChange}
              className="w-full border p-3 rounded mb-4"
            />

            {/* District */}
            <input
              type="text"
              name="district"
              placeholder="District"
              value={formData.district}
              onChange={handleChange}
              className="w-full border p-3 rounded mb-4"
            />

            {/* Password */}
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full border p-3 rounded mb-2"
            />
            <p className="text-red-500 text-sm mb-4">{errors.password}</p>

            {/* Confirm Password */}
            <input
              type="password"
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full border p-3 rounded mb-2"
            />
            <p className="text-red-500 text-sm mb-4">{errors.confirmPassword}</p>

            <button
              type="submit"
              className="w-full bg-teal-600 text-white py-3 rounded hover:bg-teal-700 transition"
            >
              Register
            </button>
          </form>
        </div>
      </div>
    </>

  )
}

export default About
