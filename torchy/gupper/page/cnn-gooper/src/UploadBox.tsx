
import { useState } from 'react'
function UploadBox() {
  //means can be file or null, but starts out null
  //var [picture, uploadPic] = useState<File| null>(null);
  var pic: File;
  var [cannotUpload, enableCantUpload] = useState(false);
  var [displayConfidence, toggleConfidence] = useState(false);
  var confidence: number = 0.0;
  var conf_str_default: string = "Confidence that this is a penguin is ";
  var load_str_deafult: string = "loading...";
  var load_str_no_response = "No reponse from server. May be down or being worked on.";

  var [conf_str, set_conf_str] = useState(conf_str_default);
  function handleImage(image: File) {

    // uploadPic(image);
    pic = image;
    evaluateImage();
    //alert("got an image");
  }

  async function evaluateImage() {
    if (!pic) {
      alert("null");
      return;
    }
    enableCantUpload(true)
    toggleConfidence(true);
    set_conf_str(load_str_deafult);
    var form = new FormData()
    form.append("data", pic);
    // /sendphoto for nginx
    const timeout = setTimeout(() => {
      set_conf_str(load_str_no_response);
    }, 8000);
    //http://127.0.0.1:8000 add this for local
    var backReturn = await fetch(
      "/sendPhoto",
      {
        method: "POST",
        body: form
      }


    );
    
    const prediction = await backReturn.json();
    clearTimeout(timeout);
    confidence = prediction.res;
    set_conf_str(conf_str_default + confidence);
    enableCantUpload(false)

  }
  //for an event draggin an image ont oa label element, don't do default behaviour (open iamge)
  function onDropEvent(event: React.DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    //get first dropped file
    const file = event.dataTransfer.files[0]
    //if not null, handle it
    if (file) {
      handleImage(file)
    }
  }


  return (

    <>
      {
        //hides based on display confidence since it assigns visible or hidden depending on value to visibility stle
      }
      {<h2 className="confidence" style={{ visibility: displayConfidence ? "visible" : "hidden" }}> {conf_str} </h2>}
      <div className="uploadWrap">
        {//need prevent deafult because default won't let drop behaviour, then pass to image handler (drag and drop)
        }
        <label className="uploadBox" onDragOver={(a) => a.preventDefault()} onDrop={
          onDropEvent
        }>
          {
            //when input changes from selection (got a file) pass it to image handler
          }
          <input type="file" accept="image/*" hidden onChange={(e) => {
            if (!e.target.files) return;
            handleImage(e.target.files[0]);
          }} disabled={cannotUpload} />
        </label>
      </div>


    </>


  );
}
export default UploadBox