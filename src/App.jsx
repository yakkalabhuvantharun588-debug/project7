import React, { useState } from 'react'
import './App.css'


export default function App() {
  const IMGURL = import.meta.env.BASE_URL;
  const [isLoginView, setIsLoginView] = useState(true);
   const [tooglePassword, setTooglePassword] = useState("password");

   
 function switchView(){     /*to change the page from login to others and it is function and user defined*/
   setIsLoginView(isLoginView === true?false:true); /* conditional statement and switchView function def */
  }

   function tooglePwd(){ 
   setTooglePassword(tooglePassword === "password"?"text" : "password");
   }

  return (
    <div className='app'>
    {isLoginView === true &&  ( /* it will work when we add onclick event*/
      <div className='login-container'>
  <h2>Sign in with email</h2>
  <div className='input-group'>
    <img className='left-icon'src={IMGURL +'mail.png'} alt='' />
    <input type='email' placeholder='Enter your email' />
  </div>
  <div className='input-group'>
    <img className='left-icon'src={IMGURL +'password.png'} alt='' />
<input type={tooglePassword} placeholder='Enter your password' />
<img className="right-icon" src={IMGURL + 'eye.png'} alt="toggle password visibility" onClick={tooglePwd} 
/>
  </div>
    <p>Dont have an account?<label onClick={()=>switchView()}>Sign up</label></p>
    <button>Sign In</button>
  </div>
  )}

  {isLoginView==false&& 
  <div className='login-container'>
  <h2>Register for a new account</h2>
  <p>if you have account already. <label onClick={()=>switchView()}>Sign in</label></p>
   
    <div className='input-group'>
    <img className='left-icon'src={IMGURL +'user.png'} alt='' />
    <input type='text' placeholder='Enter your First Name' />
  </div>
   <div className='input-group'>
    <img className='left-icon'src={IMGURL +'age.png'} alt='' />
    <input type='text' placeholder='Enter your Age' />
  </div>
    <div className='input-group'>
    <img className='left-icon'src={IMGURL +'phone.png'} alt='' />
    <input type='text' placeholder='Enter your Phone Number' />
  </div>
    <div className='input-group'>
    <img className='left-icon'src={IMGURL +'password.png'} alt='' />
    <input type='text' placeholder='Enter your Password' />
  </div>
  <button>Create Account</button>

  </div>
 
}

    </div>)
}
