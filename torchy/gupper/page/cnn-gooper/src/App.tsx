
import './App.css'
import Title from './Title.tsx'
import Upload from './UploadBox.tsx'
import Desc from './Description.tsx'
import { useState } from 'react'
/*
cd C:\Users\PensivePenguins\Documents\GitHub\PyTorch-Gupper-Identification\torchy\gupper\page\cnn-gooper

*/



//scp -i "C:\Users\PensivePenguins\Downloads\gupper-key.pem"  ec2-user@ec2-18-222-189-229.us-east-2.compute.amazonaws.com:/home/ubuntu/front "/."
//BELOW IS WORKING

//ssh to copy
/*

ssh -i "C:\Users\PensivePenguins\Downloads\guppsite.key" ssh-key-2026-10-04@34.28.157.8
*/
//ssh -i "C:\Users\PensivePenguins\Downloads\gupper-key.pem" ubuntu@ec2-3-19-61-226.us-east-2.compute.amazonaws.com
///front end copy
//scp -i "C:\Users\PensivePenguins\Downloads\gupper-key.pem" -r "C:\Users\PensivePenguins\Documents\GitHub\PyTorch-Gupper-Identification\torchy\gupper\page\cnn-gooper\dist" ubuntu@ec2-3-19-61-226.us-east-2.compute.amazonaws.com:/home/ubuntu/front
/*
 scp -i ""C:\Users\PensivePenguins\Downloads\guppsite.key"" -r "C:\Users\PensivePenguins\Documents\GitHub\PyTorch-Gupper-Identification\torchy\gupper\page\cnn-gooper\dist" ssh-key-2026-10-04@34.28.157.8:/home/ssh-key-2026-10-04/guppsite/front
*/

//back end copy
//scp -i "C:\Users\PensivePenguins\Downloads\gupper-key.pem"  "C:\Users\PensivePenguins\Documents\GitHub\PyTorch-Gupper-Identification\torchy\gupper\torchytest.py" ubuntu@ec2-3-19-61-226.us-east-2.compute.amazonaws.com:/home/ubuntu/back
/*
 scp -i "C:\Users\PensivePenguins\Downloads\guppsite.key" -r "C:\Users\PensivePenguins\Documents\GitHub\PyTorch-Gupper-Identification\torchy\gupper\" ssh-key-2026-10-04@34.28.157.8:/home/ssh-key-2026-10-04/guppsite/back

*/


//tmux attach -t uvigup
/*

front end refresh 
sudo rm -rf /var/www/html/*
sudo cp -r dist/* /var/www/html/

sudo chmod -R 755 /var/www/html/assets



remember to build, scp, corect scp destination, move to correct folder, and hard reload

backend activate
#source venv/bin/activate
 # uvicorn main:api --reload --host 127.0.0.1 --port 8000

*/



function PurplePenugin() {
  return (
    <>

      <header>
        <Title></Title>
        <Desc></Desc>
      </header>

      <section>
        <Upload></Upload>
      </section>

    </>
  );

}
type OtherProps = {
  isin: boolean;
  pic: string;
  picName: string;
};
/*
const otherEntryTest: OtherProps = {

  isin: true,
  pic: "/src/assets/gallery/in/protein.jpg",
  picName: "penguin"

}*/
// array of entries

const is_in = import.meta.glob<string>(
  "./assets/gallery/in/*.{jpg,jpeg,png}",
  { eager: true, import: "default" }
);
const is_out = import.meta.glob<string>(
  "./assets/gallery/out/*.{jpg,jpeg,png}",
  { eager: true, import: "default" }
);


const otherEntries = [
  ...Object.entries(is_in).map(([path, image]) => ({
    is_in: true,
    pic: image ,
    picName: path.split("/").pop()?.split(".")[0] ?? ""
  })),

  ...Object.entries(is_out).map(([path, image]) => ({
    is_in: false,
    pic: image,
    picName: path.split("/").pop()?.split(".")[0] ?? ""
  }))
];
function OtherEntry(props: OtherProps) {
    let info : string;
    if(props.isin) {
      info = "IN"

    }else {
      info = "NOT IN"

    }
  return (
    <article className='entry'>

      <div className='entryIMGCont'> <img className="entryIMG" src={props.pic} alt={props.picName} />
      </div>

      <div className='entryText'>
      
        <span className='entryTitle'> {info}</span>

       {/*<ul>
          {props.info.map((t: string, i: number) => (
            <li key={i}>{t}</li>
          ))}

        </ul>  */}


      </div>

    </article>
  );
}
/*
function ExEntry() {

  return (
    <article className='entry'>

      <div className='entryIMGCont'> <img className="entryIMG" src="/src/assets/clearGupper.png" alt="a penguin" />
      </div>

      <div className='entryText'>
        <span className='entryTitle'> The title of this thing</span>

        <ul>
          <li>
            thingy
          </li>
          <li>
            thingsyse
          </li>
        </ul>
      </div>

    </article>


  );

}*/


function Other() {



  const entries = otherEntries.map((e) => {

    return <OtherEntry isin={e.is_in} pic={e.pic} picName={e.picName}></OtherEntry>

  });

  return (
    <>
    <h2 className="TheTitle">
        These are some of my favorite photos of my plushies.
       <br></br> You may donwload these to test out the penguin identifier. <br></br> Note photos marked with "in" were used to train the neural network (the identifier).
       <br></br> Photos that are "not in" will give you a more honest result. <br></br>Note training data is still being expanded on, and the identifer can be very flawed :(
        
        </h2>
    { entries }
    </>
  );
}

export default function App() {
  var [content, setContent] = useState("PP");
  return (
    <>

      <nav className='nav'>
        <ul>
          <li><button className="navButton" onClick={() => setContent("PP")}> PurplePenguin</button></li>
          <li><button className="navButton" onClick={() => setContent("O")}> Favorites Gallery</button></li>
        </ul>

      </nav>
      <main>
        {content == "PP" && <PurplePenugin></PurplePenugin>}
        {content == "O" && <Other></Other>}

      </main>
    </>
  );
}
