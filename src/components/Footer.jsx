import React from 'react'
import { IoMdMail } from "react-icons/io";
import { IoMdPhonePortrait } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <div className='bg text-center text-light p-5'>
      <h3>Contact Us</h3>
      <h6 className='mt-4'><IoMdMail className='fs-4'/> rbuilder@gmail.com</h6>
      <h6><IoMdPhonePortrait className='fs-4'/> +91 9000000000</h6>
      <h5>Contact with Us</h5>
      <div className='d-flex justify-content-center align-items-center'>
        <FaWhatsapp className='fs-4 me-3'/>
        <FaInstagram className='fs-4 me-3'/>
        <FaLinkedinIn className='fs-4 me-3'/>
      </div>
      <p className='mt-3'>Designed & built with ❤️ using React</p>
      <div>

      </div>
      
    </div>
  )
}

export default Footer