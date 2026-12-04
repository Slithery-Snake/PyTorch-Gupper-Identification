from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, UploadFile,File
from pydantic import BaseModel
import asyncio

import torchytest
import io
from PIL import Image
api = FastAPI()


class CNNRes(BaseModel):
    res:float


api.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@api.post("/testy", response_model= CNNRes)
def testy():
    
    
    
    return {"res": 0.5}

lock = asyncio.Lock()

@api.post("/sendPhoto", response_model= CNNRes)
async def evaluatePhoto(data: UploadFile = File(...)):
    #read content
    #binary = await data.read()
    #convert to image
    async with lock:
        print("got request \n")
        try:
            #don't forget batch dimension yipee :D
            torchytest.cnn.eval()
            with torchytest.torch.inference_mode():
                data.file.seek(0)
                print("seeked\n")
                image = Image.open(data.file)
                image.draft(  "RGB", (512,512))
                image = image.convert("RGB")
                print("opened \n")
                image.thumbnail((512,512))
                print("thumbed \n")
                image = torchytest.format_no_aug(image)
                image = image.unsqueeze(0).to(torchytest.device) 
                
                    
                output = torchytest.cnn(image)
                output = torchytest.torch.sigmoid(output).squeeze(0).item()
                
            
            return {"res" : output}
        except Exception as e:
            return {"res": 0}
#cd C:\Users\PensivePenguins\Documents\GitHub\PyTorch-Gupper-Identification\torchy\gupper
#source venv/bin/activate
 # uvicorn main:api --reload --host 127.0.0.1 --port 8000