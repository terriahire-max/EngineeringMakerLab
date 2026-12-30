---
title: Soil Moisture Monitor
publishedDate: '2026-12-29'
updatedDate: '2026-12-29'
description: Use a 3.3 V-compatible capacitive sensor to estimate relative soil moisture.
summary: Build a simple monitor that displays a dry-to-wet reading after measuring calibration points in your own
  soil. No watering pump required.
difficulty: Intermediate
estimatedTime: 45–60 minutes
estimatedCost: $0 if all required parts are already owned
platform: Raspberry Pi Pico
featuredImage:
  alt: Soil Moisture Monitor project
  width: 1200
  height: 900
tags:
- Sensors
- ADC
- Environmental monitoring
featured: false
learningGoals:
- Read a 16-bit-scaled ADC value
- Calibrate dry and moist reference points
- Convert readings into a bounded relative percentage
parts:
- quantity: '1'
  name: Raspberry Pi Pico
  notes: MicroPython installed
- quantity: '1'
  name: Capacitive analog soil moisture sensor
  notes: Verify 3.3 V supply and analog output no higher than 3.3 V
- quantity: '1'
  name: Small pot with soil
  notes: For calibration; keep electronics dry
- quantity: '1'
  name: USB cable and wires
  notes: Use low-voltage connections only
code:
  filename: plant-monitor.py
  language: python
  content: |
    from machine import ADC, Pin
    from time import sleep

    sensor = ADC(Pin(26))

    def sample():
        total = 0
        for _ in range(20):
            total += sensor.read_u16()
            sleep(0.02)
        return total / 20

    input("Place probe in dry soil, then press Enter: ")
    dry = sample()
    input("Place probe in moist soil, then press Enter: ")
    wet = sample()
    if abs(wet - dry) < 100:
        raise ValueError("Calibration points too close; check sensor.")

    while True:
        pct = (sample() - dry) * 100 / (wet - dry)
        pct = max(0, min(100, pct))
        print("Relative moisture:", round(pct), "%")
        sleep(2)
codeExplanation:
- Averaging reduces noise.
- Two reference points handle sensors whose voltage rises or falls with moisture.
troubleshooting:
- question: Readings do not change
  answer: Check wiring and sensor supply. Calibrate with substantially different samples.
- question: Reading stays at 0 or 100
  answer: Recalibrate for the same pot and soil type.
faq:
- question: Is this absolute water content?
  answer: No. It gives a relative reading against your own calibration points.
- question: Does this kit always include a sensor?
  answer: No. Check the exact kit contents; purchase or reuse a compatible sensor separately if needed.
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

## 1. Choose a compatible sensor

Use a capacitive analog sensor documented for a 3.3 V supply and 0–3.3 V analog output. Connect VCC to 3V3(OUT), ground to GND, and analog output to GP26/ADC0. Do not connect a 5 V sensor output to the Pico.

## 2. Calibrate in soil

Follow the Shell prompts. Insert only the sensor probe into dry soil, press Enter, then insert the probe into moist soil and press Enter. Keep the electronic end dry and follow the sensor instructions.

## 3. Monitor the reading

The percent is relative to your two calibration readings, not laboratory volumetric water content. Repeat calibration for different soil types.

> **Build note:** This is an independently prepared learning example. The example has been reviewed for consistency but has not been tested on physical hardware by Engineering Maker Lab. Confirm the board, wiring, module ratings and installed software before running it.
