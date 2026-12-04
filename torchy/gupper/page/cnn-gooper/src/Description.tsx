

import gupper from "./assets/clearGupper.png"
function Description() {


return(
    <>
        <h2 className="TheTitle">
        What is this?
        
        </h2>
        <h3 className="details"> 
            <p className="detail_text">
        This is a super serious (joke) website on identifying whether your photo contains 
        a  
        &nbsp;
        <a   href="https://www.amazon.ca/Pillow-Pets-Polly-Penguin-Puff/dp/B0CLYSW13Y" className="link">  polly pillow pet penguin  </a>
         &nbsp;
         Try using this sample picture  &nbsp; <a href="/src/assets/sampleGupper.jpg" className="link"  download>here.</a>
      <br></br> Note this is a work in progress, and results may vary. Still getting training data, fine tuning learning model, and sharpening my web dev skills.
      Works best if penguin is in clear view.
        </p>     
        
     
        </h3>
       <img className="imggupper" src={gupper} alt = "a penguin" />

        <h3>
        Upload here!

        </h3>
    </>


);
}
export default Description