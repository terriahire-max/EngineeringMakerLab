---
title: ESP32 Light Level Meter
publishedDate: '2026-12-29'
updatedDate: '2026-12-29'
description: Measure light intensity with a photoresistor and an ESP32 analog input.
summary: Create a relative light meter with a voltage divider and observe its changing raw readings through the
  Serial Monitor.
difficulty: Beginner
estimatedTime: 30–45 minutes
estimatedCost: $0 if all required parts are already owned
platform: Classic ESP32 DevKit (ESP32-WROOM-32)
featuredImage:
  alt: ESP32 Light Level Meter project
  width: 1200
  height: 900
tags:
- ESP32
- ADC
- Sensors
featured: false
learningGoals:
- Build a voltage divider
- Use ADC1 on a classic ESP32
- Average sampled measurements
parts:
- quantity: '1'
  name: Classic ESP32 DevKit
  notes: ESP32-WROOM-32 board with GPIO34 exposed; other variants differ
- quantity: '1'
  name: Photoresistor
  notes: Analog light sensor
- quantity: '1'
  name: 10 kΩ resistor
  notes: Voltage divider
- quantity: '1'
  name: Breadboard and jumper wires
  notes: 3.3 V only
code:
  filename: esp32-light-meter.ino
  language: cpp
  content: |
    const int lightPin = 34;

    void setup() {
      Serial.begin(115200);
      analogReadResolution(12);
    }

    void loop() {
      unsigned long total = 0;
      for (int i = 0; i < 16; ++i) {
        total += analogRead(lightPin);
        delay(5);
      }
      Serial.print("Relative raw light: ");
      Serial.println(total / 16);
      delay(250);
    }
codeExplanation:
- The voltage divider changes voltage with ambient light.
- Sixteen readings are averaged to reduce fluctuations.
troubleshooting:
- question: The pin is unavailable
  answer: Verify your exact ESP32 variant and its board pinout.
- question: Readings saturate
  answer: Confirm the divider and sensor orientation; choose a resistor appropriate to the sensor. Never exceed
    the GPIO voltage ratings.
faq:
- question: Does this measure lux?
  answer: No, it shows a relative raw sensor reading.
- question: Can I use an ESP32 camera board?
  answer: Only after selecting a documented unused ADC pin and adapting the instructions.
relatedTutorials:
- title: Breadboard Basics
  href: /tutorials/breadboard-basics
- title: GPIO Explained
  href: /tutorials/gpio-explained
relatedBuyingGuide:
  title: Browse compatible products
  href: /products/?collection=miscellaneous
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
- title: Espressif Arduino-ESP32 ADC API
  href: https://docs.espressif.com/projects/arduino-esp32/en/latest/api/adc.html
  description: Analog input API and variant differences.
---

## 1. Wire the voltage divider

On a classic ESP32 DevKit, connect the photoresistor between 3V3 and GPIO34, and a 10 kΩ resistor from GPIO34 to GND. Do not use 5 V. GPIO34 is an input-only pin on this chip. For ESP32-S3, C3 or camera boards, find the correct ADC pin from the manufacturer; do not assume GPIO34 works.

## 2. Upload and observe

Select the matching board in Arduino IDE. Open Serial Monitor at 115200 baud. Cover and illuminate the sensor, and compare the relative readings.

## 3. Calibrate

Collect readings in bright and dark conditions. ADC readings may be nonlinear and board-dependent; this is not a calibrated lux meter.

> **Build note:** This is an independently prepared learning example. The example has been reviewed for consistency but has not been tested on physical hardware by Engineering Maker Lab. Confirm the board, wiring, module ratings and installed software before running it.
