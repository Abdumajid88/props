import "./App.css";
import Card from "./companets/Card/Card";
import img1 from '/public/img1.png';
import img2 from '/public/img2.png';
import img3 from '/public/img3.png';
import dalaa from '/public/dalaa.png';
import Box from "./companets/Box/Box";


function App() {
  return <>

    <div className="cardes">
      <Card img={img1} name={"Emily Johnson"} ish={"Product Manager"} soxa={"Technology"}/>
      <Card img={img2} name={"Arjun Patel"} ish={"Software Engineer"} soxa={"Design"}/>
      <Card img={img3} name={"Carlos Hernández"} ish={"UI Designer"} soxa={"Design"}/>
      <Card img={img1} name={"Amina Idris"} ish={"Marketing Specialist"} soxa={"Marketing"}/>
      <Card img={img2} name={"Takumi Sato"} ish={"HR Specialist"} soxa={"Human Resources"}/>
      <Card img={img3} name={"Chen Wei"} ish={"Data Analyst"} soxa={"Data Science"}/>
      <Card img={img1} name={"Emma Dubois"} ish={"Sales Manager"} soxa={"Sales"}/>
      <Card img={img2} name={"Igor Sokolov"} ish={"Quality Assurance"} soxa={"Quality Control"}/>
     
    </div>

<div className="boxes">

<Box img={dalaa} matin={"Unraveling the Mysteries of the Ocean"} matin2={"From the mesmerizing marine life that inhabits the coral reefs to the vast and uncharted depths that hold untold secrets, we embark on a journey of discovery and exploration. "} />
<Box img={dalaa} matin={"Unraveling the Mysteries of the Ocean"} matin2={"From the mesmerizing marine life that inhabits the coral reefs to the vast and uncharted depths that hold untold secrets, we embark on a journey of discovery and exploration. "} />
<Box img={dalaa} matin={"Unraveling the Mysteries of the Ocean"} matin2={"From the mesmerizing marine life that inhabits the coral reefs to the vast and uncharted depths that hold untold secrets, we embark on a journey of discovery and exploration. "} />
<Box img={dalaa} matin={"Unraveling the Mysteries of the Ocean"} matin2={"From the mesmerizing marine life that inhabits the coral reefs to the vast and uncharted depths that hold untold secrets, we embark on a journey of discovery and exploration. "} />

</div>
  </>;
}

export default App;
