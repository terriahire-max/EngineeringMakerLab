---
title: Reaction Timer Game
publishedDate: '2026-12-29'
updatedDate: '2026-12-29'
description: Measure your reaction time using an LED, push button and a Pico.
summary: Wait for a random light signal, press a button and compare your reaction times in milliseconds. Learn timing
  and false-start detection.
difficulty: Beginner
estimatedTime: 35–50 minutes
estimatedCost: $0 if all required parts are already owned
platform: Raspberry Pi Pico
featuredImage:
  alt: Reaction Timer Game project
  width: 1200
  height: 900
tags:
- Timing
- Buttons
- MicroPython
featured: false
learningGoals:
- Use active-low button inputs
- Measure elapsed time with ticks_ms and ticks_diff
- Detect false starts
parts:
- quantity: '1'
  name: Pico with MicroPython
  notes: USB-powered
- quantity: '1'
  name: LED
  notes: Standard low-current LED
- quantity: '1'
  name: 330 Ω resistor
  notes: In series with LED
- quantity: '1'
  name: Momentary push button
  notes: Normally open
- quantity: '1'
  name: Breadboard and jumper wires
  notes: For low-voltage wiring
code:
  filename: reaction-game.py
  language: python
  content: |
    from machine import Pin
    from time import sleep_ms, ticks_ms, ticks_diff
    from random import randint

    led = Pin(15, Pin.OUT)
    button = Pin(14, Pin.IN, Pin.PULL_UP)

    while True:
        led.off()
        while not button.value():
            sleep_ms(10)
        sleep_ms(50)
        print("Wait for the light...")
        start = ticks_ms()
        wait = randint(2000, 5000)
        early = False
        while ticks_diff(ticks_ms(), start) < wait:
            if not button.value():
                early = True
                break
            sleep_ms(1)
        if early:
            print("False start!")
        else:
            led.on()
            start = ticks_ms()
            while button.value():
                sleep_ms(1)
            elapsed = ticks_diff(ticks_ms(), start)
            led.off()
            print("Reaction:", elapsed, "ms")
        sleep_ms(700)
codeExplanation:
- Pin.PULL_UP means a press reads 0.
- A random delay discourages guessing.
- ticks_diff handles timer wraparound.
troubleshooting:
- question: LED never lights
  answer: Check polarity and the series resistor.
- question: Every round says false start
  answer: Check the button orientation and wiring to GP14 and GND.
faq:
- question: Why is the score in milliseconds?
  answer: It is an elapsed-time measurement from the LED signal to the first detected press.
- question: Can I use the built-in LED?
  answer: Yes with the correct board-specific LED pin; this guide uses an external LED.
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

## 1. Wire the reaction circuit

With USB disconnected, wire GP15 through the 330 Ω resistor to LED anode, LED cathode to GND. Connect a push button between GP14 and GND. The internal pull-up makes an unpressed button read HIGH. Verify the Pico pin labels, then reconnect USB.

## 2. Run the program

Use Thonny with MicroPython. Each round waits between two and five seconds before lighting the LED. Press the button only when it lights; watch the result in the Shell.

## 3. Analyze the results

Try five rounds. Compare the median with the best result. A press during the waiting period is reported as a false start.

> **Build note:** This is an independently prepared learning example. The example has been reviewed for consistency but has not been tested on physical hardware by Engineering Maker Lab. Confirm the board, wiring, module ratings and installed software before running it.
