
import Webcam from "react-webcam";
import { useRef, useState } from "react";


function Register(){

  const webcamRef = useRef(null);
  
const [name,setName] = useState("");
const [rollNo,setRollNo] = useState("");
const [msg,setMsg] = useState("");



  const captureAndRegister = async (e)=>{
  e.preventDefault();

  const imageSrc =
    webcamRef.current.getScreenshot();

  if(!imageSrc){
    alert("Capture failed");
    return;
  }

  // convert base64 → blob
  const blob = await fetch(imageSrc)
    .then(res=>res.blob());

  const fd = new FormData();
  fd.append("name", name);
  fd.append("rollNo", rollNo);
  fd.append("file", blob, "photo.jpg");

  const res = await fetch(
    "http://localhost:8084/register",
    {
      method:"POST",
      body:fd,
      credentials:"include"
    }
  );

  const text = await res.text();
  setMsg(text);
};



  const handleSubmit = async (e)=>{
    e.preventDefault();

    const formData = new FormData(e.target);

    const res = await fetch(
      "http://localhost:8084/register",
      {
        method:"POST",
        body:formData,
  credentials:"include"
      }
    );

    const text = await res.text();
    setMsg(text);
  };

  return(
    <div style={{textAlign:"center"}}>
      <h2>Register Student</h2>

        <Webcam
  ref={webcamRef}
  screenshotFormat="image/jpeg"
  width={250}
/>

<br/>


      <form onSubmit={handleSubmit}>

       <input
  placeholder="Name"
  onChange={e=>setName(e.target.value)}
/><br/><br/>

<input
  placeholder="Roll No"
  onChange={e=>setRollNo(e.target.value)}
/><br/><br/>

<button onClick={captureAndRegister}>
  Capture & Register
</button>




      </form>

      <p>{msg}</p>
    </div>
  );
}

export default Register;
