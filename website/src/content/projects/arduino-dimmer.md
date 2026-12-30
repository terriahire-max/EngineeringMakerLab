---
title: Arduino LED Dimmer
publishedDate: '2026-12-29'
updatedDate: '2026-12-29'
description: Control the brightness of an LED with a potentiometer and PWM.
summary: Turn a knob to change LED brightness smoothly while studying the relationship between analog input and
  PWM output.
difficulty: Beginner
estimatedTime: 25–40 minutes
estimatedCost: $0 if all required parts are already owned
platform: Arduino Uno R3 or R4
featuredImage:
  alt: Arduino LED Dimmer project
  width: 1200
  height: 900
tags:
- Analog input
- PWM
- Arduino
featured: false
learningGoals:
- Read a potentiometer on A0
- Map analog values to PWM duty cycle
- Observe brightness changes
parts:
- quantity: '1'
  name: Arduino Uno R3 or R4
  notes: Use default 10-bit analog and 8-bit PWM settings
- quantity: '1'
  name: 10 kΩ potentiometer
  notes: Three terminals
- quantity: '1'
  name: LED and 330 Ω resistor
  notes: Series resistor
- quantity: '1'
  name: Breadboard and jumper wires
  notes: USB-powered
code:
  filename: arduino-dimmer.ino
  language: cpp
  content: |
    const int inputPin = A0;
    const int lampPin = 9;

    void setup() {
      pinMode(lampPin, OUTPUT);
      Serial.begin(9600);
    }

    void loop() {
      int raw = analogRead(inputPin);
      int duty = map(raw, 0, 1023, 0, 255);
      duty = constrain(duty, 0, 255);
      analogWrite(lampPin, duty);
      Serial.println(duty);
      delay(40);
    }
codeExplanation:
- The default analog input range is 0–1023.
- The default PWM value is 0–255.
- Brightness is controlled by rapidly switching the LED.
troubleshooting:
- question: Knob works backward
  answer: Swap the two outer terminals.
- question: LED only switches fully on and off
  answer: Confirm the output pin supports PWM and use analogWrite rather than digitalWrite.
faq:
- question: Does the LED receive variable DC voltage?
  answer: PWM switches the digital output rapidly; its average duty cycle changes brightness.
- question: Can I use ESP32 wiring?
  answer: Do not reuse 5 V wiring on a 3.3 V board.
relatedTutorials:
- title: Breadboard Basics
  href: /tutorials/breadboard-basics
- title: GPIO Explained
  href: /tutorials/gpio-explained
relatedBuyingGuide:
  title: Browse compatible products
  href: /products/?collection=arduino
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
- title: Arduino analog input reference
  href: https://docs.arduino.cc/tutorials/uno-rev3/AnalogReadSerial/
  description: Board-specific potentiometer wiring and reading analog input.
---

## 1. Wire the input

With power disconnected, connect the two outer potentiometer terminals to 5 V and GND; connect the middle wiper to A0.

## 2. Wire the output

Connect Arduino D9 through the 330 Ω resistor to LED anode and cathode to GND. Check wiring before connecting USB.

## 3. Run and experiment

Select the exact Uno board in Arduino IDE. Upload the sketch and turn the knob. Compare knob position, PWM and perceived brightness using the Serial Monitor.

> **Build note:** This is an independently prepared learning example. The example has been reviewed for consistency but has not been tested on physical hardware by Engineering Maker Lab. Confirm the board, wiring, module ratings and installed software before running it.
