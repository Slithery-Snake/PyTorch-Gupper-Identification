
import sys;
import os;
print(sys.path)
print(os.getcwd())
import torch
from torch import nn
from torch.utils.data import random_split, DataLoader, Dataset

import torchvision
from torchvision import datasets, transforms

from torchvision.transforms import ToTensor
import matplotlib
from matplotlib import pyplot

# Check versions
# Note: your PyTorch version shouldn't be lower than 1.10.0 and torchvision version shouldn't be lower than 0.11
print(
    f"PyTorch version: {torch.__version__}\ntorchvision version: {torchvision.__version__}"
)

res_width = 224
res_height = 224
device = "cpu"


class AugmentedDataSet(Dataset):
    def __init__(self, image_paths, labels):
        super


format = transforms.Compose(
    [
        transforms.Resize((224, 224)),
        transforms.RandomHorizontalFlip(p=0.5),
        transforms.RandomRotation(5),
        transforms.ColorJitter(brightness=0.1, contrast=0.1, saturation=0.1, hue=0.02),
        transforms.ToTensor()
    ]
)
format_no_aug = transforms.Compose(
    [transforms.Resize((224, 224)),
     transforms.ToTensor()
    ]
)




class GupperCNN(nn.Module):
    def __init__(self, input_size: int, units: int, output_size: int):
        super().__init__()
        self.model = nn.Sequential(
            # first
            nn.Conv2d(input_size, units, 3, padding=1),
             nn.Conv2d(units, units, 3, padding=1),
            nn.ReLU(),
            # nn.Conv2d(units, units, 3, padding=1),
            # nn.ReLU(),
            nn.MaxPool2d(2),
            # second
            #  nn.Conv2d(units, units, 3, padding=1),
            #  nn.ReLU(),
            nn.Conv2d(units, 2 * units, 3, padding=1),
             nn.Conv2d(2*units,2* units, 3, padding=1),
            nn.ReLU(),
            nn.MaxPool2d(2),
            # third
            #  nn.Conv2d(units, units, 3, padding=1),
            # nn.ReLU(),
            nn.Conv2d(2 * units, 4 * units, 3, padding=1),
             nn.Conv2d(4*units,4* units, 3, padding=1),
            nn.ReLU(),
            nn.Dropout2d(p=0.1),
            nn.MaxPool2d(2),
            # output
            nn.Flatten(),
            nn.Dropout(p=0.3),
            nn.Linear(4 * units * (res_width // 8) * (res_height // 8), output_size),
        )

    def forward(self, x: torch.Tensor):
        x = self.model(x)
        return x

cnn = GupperCNN(input_size=3, units=16, output_size=1).to(device)
cost = nn.BCEWithLogitsLoss()
optimizer = torch.optim.SGD(params=cnn.parameters(), lr=0.001, momentum=0.9)

if __name__ == "__main__":

    data_set = datasets.ImageFolder(
        root=r"C:\Users\PensivePenguins\Documents\GitHub\PyTorch-Gupper-Identification\torchy\gupper\classifications",
        transform=format,
    )
    train_size = int(0.9 * len(data_set))
    test_size = len(data_set) - train_size


    train_data, test_data = random_split(
        data_set, [train_size, test_size], generator=torch.Generator().manual_seed(123)
    )
    train_loader = DataLoader(train_data, batch_size=32, shuffle=True)
    test_loader = DataLoader(test_data, batch_size=32, shuffle=False)



    def train_cnn(num_epoch):
        for epoch in range(num_epoch):
            cnn.train()
            print(f"now on epoch {epoch} \n")
            reminder = 0
            for img, labels in train_loader:
                img, labels = img.to(device), labels.to(device)
                # needed becuase cost function is a x*1 tensor and labels is a list
                labels = labels.unsqueeze(1).float()
                forward = cnn(img)
                loss = cost(forward, labels)
                optimizer.zero_grad()
                loss.backward()
                optimizer.step()
                reminder += 1
                if reminder > 3:
                    print("still running...\n")
                    reminder = 0
            print("done an epoch \n")


    def eval():
        cnn.eval()
        total = 0
        correct = 0
        with torch.inference_mode():

            for img, labels in test_loader:
                # label is a list, unsqueeze changes to x * 1 tensor
                labels = labels.unsqueeze(1).float()
                img, labels = img.to(device), labels.to(device)
                output = torch.sigmoid(cnn(img))
                print(output)
                # need float to match labels
                is_gupper = (output > 0.5).float()
                # sum how many correct, then extract sum from tensor
                correct += (is_gupper == labels).sum().item()
                total += labels.size(0)
        percent = correct / total
        print(f"correct guessed guppers is {percent} \n")





    def spec_eval(index):
        cnn.eval()
        with torch.inference_mode():
            img, label = test_loader.dataset[index]
            # need unsqueeze for batch dim
            img = img.unsqueeze(0).to(device)

            output = torch.sigmoid((cnn(img)))
            print("output is \n")
            print(output)
            print("\n")
            print(f"label is {label} \n")
            print("img is \n")
            # remove batch dim
            picture = img.squeeze(0)

            pyplot.imshow(transforms.functional.to_pil_image(picture))
            pyplot.show()

def eval_imported():
    return 0

def save():
    torch.save(cnn.state_dict(), "cnn_save.pth")


def load():
    cnn.load_state_dict(torch.load("cnn_save.pth"))
    cnn.eval()


def user_in():
    instruction = int(
        input(
            " 0 for train, 1 for full evaluation, 2 for eval a specific image, 3 to SAVE, 123 to LOAD  101 to EXIT \n"
        )
    )
    match instruction:
        case 0:
            print("run")
            try:
                epoch_c = int(input(" how much epoch? \n"))
            except ValueError:
                epoch_c = 1
            if epoch_c >= 1:
                print("training please wait \n")
                train_cnn(epoch_c)

            user_in()
        case 1:
            print("full")
            eval()
            user_in()
        case 2:
            print("eval")
            try:
                i = int(input(" which photo \n"))
            except ValueError:
                i = 0
            spec_eval(i)
            user_in()
        case 3:
            print("save")
            save()
            user_in()
        case 123:
            print("load")
            load()
            user_in()
        case 101:
            exit()
        case _:  # Wildcard acting as the 'default' case
            user_in()


if __name__ == "__main__":
    user_in()
else:
    load()
