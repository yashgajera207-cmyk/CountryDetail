import React from 'react'

const Contact = () => {
  const handlerFormSubmit = (formData) =>{
    const formInputData = Object.fromEntries(formData.entries())  
    console.log(formInputData)
  };
  return (
    <section className='section-contact'>
      <h2 className='container-title'>Contact Us</h2>
      <div className='contact-wrapper container'>
      <form action={handlerFormSubmit}>
        <input
        className='form-control'
        type="text"
        placeholder='Enter Your Name'
        name="username"
        required
        autoComplete='false'              
        />
        <input
        type="email"
        className='form-control'
        placeholder='Enter Your Email'
        name="email"
        required
        autoComplete='false'               
        />
        <textarea
        className='form-control'
        rows="10"  
        type="text"   
        placeholder='Enter Your Message'
        name="message"
        required
        autoComplete='false'>
       </textarea>
       <button type="submit" value="send">Send</button>
      </form>
      </div>
    </section>
  )
}

export default Contact
