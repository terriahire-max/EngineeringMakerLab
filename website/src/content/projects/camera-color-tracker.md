---
title: Camera Color Tracker
publishedDate: '2026-12-29'
updatedDate: '2026-12-29'
description: Detect and outline a colored object with a Raspberry Pi and USB camera.
summary: Use OpenCV to identify a bright green object locally. Learn color thresholds, masks and bounding rectangles,
  an introductory computer-vision technique rather than trained AI.
difficulty: Intermediate
estimatedTime: 60–90 minutes
estimatedCost: $0 if all required parts are already owned
platform: Raspberry Pi with USB UVC camera
featuredImage:
  alt: Camera Color Tracker project
  width: 1200
  height: 900
tags:
- Computer vision
- Python
- Camera
featured: false
learningGoals:
- Convert camera frames from BGR to HSV
- Use a threshold mask and contour area
- Draw a bounding rectangle around the largest matching object
parts:
- quantity: '1'
  name: Raspberry Pi with Raspberry Pi OS Desktop
  notes: Python 3 and OpenCV installed
- quantity: '1'
  name: USB UVC webcam
  notes: Use a compatible camera; not all CSI cameras work with this code
- quantity: '1'
  name: Bright green object
  notes: Do not film people or private spaces
- quantity: '1'
  name: Display and keyboard
  notes: For viewing local output
code:
  filename: camera-color-tracker.py
  language: python
  content: |
    import cv2

    camera = cv2.VideoCapture(0)
    if not camera.isOpened():
        camera.release()
        raise RuntimeError("Cannot open camera 0")

    try:
        while True:
            ok, frame = camera.read()
            if not ok:
                break
            hsv = cv2.cvtColor(frame, cv2.COLOR_BGR2HSV)
            mask = cv2.inRange(hsv, (35, 80, 70), (85, 255, 255))
            contours, _ = cv2.findContours(
                mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
            if contours:
                best = max(contours, key=cv2.contourArea)
                if cv2.contourArea(best) > 400:
                    x, y, w, h = cv2.boundingRect(best)
                    cv2.rectangle(frame, (x, y), (x+w, y+h), (0, 255, 0), 2)
            cv2.imshow("Color tracker", frame)
            if cv2.waitKey(1) & 0xFF == ord("q"):
                break
    finally:
        camera.release()
        cv2.destroyAllWindows()
codeExplanation:
- HSV separates hue from saturation and brightness.
- The mask isolates pixels in a selected color range.
- Contours group regions and the rectangle highlights the largest sufficiently large region.
troubleshooting:
- question: No video appears
  answer: Verify the UVC camera index, permissions, desktop session and OpenCV installation.
- question: The wrong object is outlined
  answer: Use a neutral background and adjust the HSV range under consistent lighting.
faq:
- question: Is this AI object recognition?
  answer: No. It is rule-based color tracking, a useful foundation for later vision work.
- question: Does this record video?
  answer: No, the sample processes live frames locally and displays them only.
relatedTutorials:
- title: Breadboard Basics
  href: /tutorials/breadboard-basics
- title: GPIO Explained
  href: /tutorials/gpio-explained
relatedBuyingGuide:
  title: Browse compatible products
  href: /products/?collection=ai-vision
relatedProjects:
- title: Blink an LED
  description: Practice GPIO output before combining inputs and outputs.
  difficulty: Beginner
  href: /projects/blink-led
- title: Read a Push Button
  description: Review an active-low digital input.
  difficulty: Beginner
  href: /projects/push-button-input
officialResources:
- title: OpenCV documentation
  href: https://docs.opencv.org/4.x/
  description: Reference for image processing, video capture and Python APIs.
---

## 1. Prepare the camera

Connect a compatible UVC webcam and verify camera access in Raspberry Pi OS. Use Python with OpenCV (cv2) installed through an appropriate OS package such as python3-opencv. This guide does not assume the camera included in any kit.

## 2. Run the color-tracking code

Place a green object against a neutral background and run the program from the desktop. Press q in the video window to exit. Frames are processed locally and not saved or uploaded.

## 3. Adjust the color range

Experiment with lighting and change the hue limits and minimum area. This is classical color segmentation, not face recognition or a trained AI model.

> **Build note:** This is an independently prepared learning example. The example has been reviewed for consistency but has not been tested on physical hardware by Engineering Maker Lab. Confirm the board, wiring, module ratings and installed software before running it.
