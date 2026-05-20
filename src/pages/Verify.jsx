import { useState, useEffect, useRef } from "react";
import Webcam from "react-webcam";


function Verify() {

    const [result, setResult] = useState(null);
    const [students, setStudents] = useState([]);
    const [selectedId, setSelectedId] = useState("");
    const webcamRef = useRef(null);


    useEffect(() => {
        fetch("http://localhost:8084/students")
            .then(r => r.json())
            .then(setStudents);
    }, []);

    const capture = async ()=>{

  if(!selectedId){
    alert("Select student first!");
    return;
  }

  const imageSrc =
    webcamRef.current.getScreenshot();

  // convert base64 → blob
  const blob = await fetch(imageSrc)
    .then(res=>res.blob());

  const fd = new FormData();
  fd.append("id", selectedId);
  fd.append("file", blob, "capture.jpg");

  const res = await fetch(
    "http://localhost:8084/verify",
    {
      method:"POST",
      body:fd
    }
  );

  const data = await res.json();
  setResult(data);
};


    const handleVerify = async (e) => {

        if (!selectedId) {
            alert("Please select student first!");
            return;
        }

        const fd = new FormData();
        fd.append("id", selectedId);
        fd.append("file", e.target.files[0]);

        const res = await fetch(
            "http://localhost:8084/verify",
            { method: "POST", body: fd }
        );

        const data = await res.json();
        setResult(data);
    };


    return (
        <div style={{ textAlign: "center" }}>

            <h2>Verify Student</h2>

            <Webcam
                ref={webcamRef}
                screenshotFormat="image/jpeg"
                width={250}
            />

            <br />

            <button onClick={capture}>
  Capture & Verify
</button>

<br/><br/>


            <select
                onChange={(e) => setSelectedId(e.target.value)}
            >
                <option value="">
                    Select Student
                </option>

                {students.map(s => (
                    <option key={s.id} value={s.id}>
                        {s.name}
                    </option>
                ))}
            </select>

            <br /><br />

            <input type="file" onChange={handleVerify} />

            {result && (
                <div>
                    <h3>{result.status}</h3>
                    <p>{result.name}</p>
                    <p>{result.rollNo}</p>

                    {result.photoBase64 && (
                        <img
                            src={`data:image/jpeg;base64,${result.photoBase64}`}
                            width="200"
                        />
                    )}
                </div>
            )}

        </div>
    );
}

export default Verify;
