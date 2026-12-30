---
title: RGB Color Mixer
publishedDate: '2026-12-29'
updatedDate: '2026-12-29'
description: Mix red, green and blue LED brightness using three PWM outputs.
summary: Build an RGB light and explore additive color mixing by changing the duty cycle of three channels.
difficulty: Beginner
estimatedTime: 30–45 minutes
estimatedCost: $0 if all required parts are already owned
platform: Raspberry Pi Pico
featuredImage:
  alt: RGB Color Mixer project
  width: 1200
  height: 900
tags:
- RGB
- PWM
- Light
featured: false
learningGoals:
- Use independent PWM channels
- Create colors with additive mixing
- Use a resistor for each LED die
parts:
- quantity: '1'
  name: Raspberry Pi Pico
  notes: MicroPython installed
- quantity: '1'
  name: Common-cathode RGB LED
  notes: Identify legs with its datasheet
- quantity: '3'
  name: 330 Ω resistors
  notes: One per color channel
- quantity: '1'
  name: Breadboard and jumper wires
  notes: USB power only
code:
  filename: colorful-light.py
  language: python
  content: |
    from machine import Pin, PWM
    from time import sleep

    channels = [PWM(Pin(n)) for n in (10, 11, 12)]
    for channel in channels:
        channel.freq(1000)

    def color(r, g, b):
        for channel, percent in zip(channels, (r, g, b)):
            channel.duty_u16(int(max(0, min(100, percent)) * 65535 / 100))

    while True:
        for values in [(100, 0, 0), (80, 80, 0), (0, 80, 80),
                       (80, 0, 80), (60, 60, 60), (0, 0, 0)]:
            color(*values)
            sleep(1.5)
codeExplanation:
- Three PWM outputs independently control brightness.
- Duty cycle ranges from 0 to 65535.
troubleshooting:
- question: Colors do not match the names
  answer: Check which legs are red, green and blue.
- question: LED is dark
  answer: Confirm it is common-cathode, not common-anode.
faq:
- question: Why three resistors?
  answer: Each LED color has a different forward voltage and requires current limiting.
- question: Can I use common-anode?
  answer: Yes with a separately adapted wiring and inverted duty cycle; this guide is common-cathode only.
relatedTutorials:
- title: Breadboard Basics
  href: /tutorials/breadboard-basics
- title: GPIO Explained
  href: /tutorials/gpio-explained
relatedBuyingGuide:
  title: Browse compatible products
  href: /products/?collection=raspberry-pi-pico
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
- title: MicroPython RP2 reference
  href: https://docs.micropython.org/en/latest/rp2/quickref.html
  description: Check pin naming, digital input, PWM and ADC APIs for your installed firmware.
---

## 1. Identify the LED

Use a common-cathode RGB LED. Connect its common cathode to GND. Do not assume the leg order from appearance.

## 2. Wire three channels

Wire GP10 through 330 Ω to red anode, GP11 through 330 Ω to green anode and GP12 through 330 Ω to blue anode. Power off before changing wires.

## 3. Run the mixer

Upload the code. Observe red, yellow, cyan, magenta and white. Change intensity values from 0 to 100 and compare colors. White balance varies by LED.

> **Build note:** This is an independently prepared learning example. The example has been reviewed for consistency but has not been tested on physical hardware by Engineering Maker Lab. Confirm the board, wiring, module ratings and installed software before running it.
