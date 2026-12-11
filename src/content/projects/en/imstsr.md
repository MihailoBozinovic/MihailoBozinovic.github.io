---
name: "IMS TSR"
order: 1
line: "AI that finds road signs in GoPro survey footage and places each one on the map."
client: "IMS Institute, Belgrade"
figures:
  - value: "333"
    unit: "sign classes"
  - value: "0.891"
    unit: "mAP50"
  - value: "70"
    unit: "screens"
stack: ["Next.js", "Laravel", "FastAPI", "YOLOv8", "RunPod"]
url: https://ims-tsr.com
video: /work/imstsr.mp4
---

## Problem

Road signs were inventoried by hand: someone watches the footage and types what they see, and the recorded position is the camera's, not the sign's. Across a road network that is months of work for a register that is stale the day it is finished.

## What I built

A platform that finds signs in GoPro footage and photos by itself, tracks each one across frames and works out where it really stands from the GPS trace, the camera's field of view and the size of the plate. The result is a map of every sign per road and section. Two surveys of the same road can be compared, so missing, damaged and moved signs show up at once. Each client sees only their own roads.

## AI and automation

The model is YOLOv8x fine-tuned on 333 sign classes and trained on 6,337 images. On validation it reaches 0.869 precision and 0.891 mAP50. Processing runs on rented GPU servers that the system starts when work arrives and stops when it is done. It tries several GPU types in turn and stays under a monthly spend limit.
