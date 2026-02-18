
import './App.css';
import LoginModal from './Components/LoginModal';
import SignUpmodal from './Components/SignUpmodal';
import { useState } from 'react';

function App() {
  const [loginModalOpen, setLoginModalOpen] =useState(false);
  const handleLoginClick = () => {  
    // Logic to open the login modal
    setLoginModalOpen(true);  
    console.log('Login button clicked');  

  }
  return (
    <div className="App">
      
     <nav style={{display:"flex",height:"50px",width:"100%",alignItems:'center',justifyContent:'space-between',padding:'0 20px',boxShadow:'0 0 10px rgba(0,0,0,0.1)',position:'sticky',top:0,backgroundColor:'#fff',zIndex:100}}>
        <span style={{color:'red',fontSize:20}}>React App</span>
        <ul style={{display:"flex",justifyContent:"end",alignItems:'center',gap:20,listStyle:'none',width:'50%',height:'100%',alignItems:'center'}}>
          <li > <a href={LoginModal} >Login</a></li>
           <li > <a href={SignUpmodal}>Sign Up</a></li>
        </ul>
      </nav>
     
    </div>
  );
}

export default App;
