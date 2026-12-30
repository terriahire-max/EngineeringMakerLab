---
title: Pico W Wireless LED Controller
publishedDate: '2026-12-29'
updatedDate: '2026-12-29'
description: Control the onboard Pico W LED from a browser on a trusted local network.
summary: Create a tiny local HTTP interface and learn how a microcontroller can respond to a request over Wi-Fi.
  No cloud service or account is required.
difficulty: Intermediate
estimatedTime: 45–75 minutes
estimatedCost: $0 if all required parts are already owned
platform: Raspberry Pi Pico W
featuredImage:
  alt: Pico W Wireless LED Controller project
  width: 1200
  height: 900
tags:
- Wi-Fi
- IoT
- MicroPython
featured: false
learningGoals:
- Connect a microcontroller to Wi-Fi
- Handle a basic HTTP request
- Distinguish local control from public internet access
parts:
- quantity: '1'
  name: Raspberry Pi Pico W or Pico 2 W
  notes: Correct Wi-Fi-enabled MicroPython firmware
- quantity: '1'
  name: USB cable
  notes: For power and Shell
- quantity: '1'
  name: Trusted local 2.4 GHz Wi-Fi network
  notes: Use a private lab network; not a public hotspot
code:
  filename: wireless-control-experiments.py
  language: python
  content: |
    import network
    import socket
    from machine import Pin
    from time import sleep

    SSID = "YOUR_LOCAL_WIFI"
    PASSWORD = "YOUR_WIFI_PASSWORD"
    led = Pin("LED", Pin.OUT)
    wlan = network.WLAN(network.STA_IF)
    wlan.active(True)
    wlan.connect(SSID, PASSWORD)
    for _ in range(30):
        if wlan.isconnected():
            break
        sleep(1)
    if not wlan.isconnected():
        wlan.active(False)
        raise RuntimeError("Wi-Fi connection failed")

    ip = wlan.ifconfig()[0]
    print("Open http://" + ip + "/ on your local network")
    server = socket.socket()
    server.bind((ip, 80))
    server.listen(1)
    try:
        while True:
            client, _ = server.accept()
            try:
                client.settimeout(2)
                request = client.recv(1024).split(b"\r\n", 1)[0].split()
                if len(request) >= 2 and request[0] == b"GET":
                    if request[1] == b"/on":
                        led.on()
                    elif request[1] == b"/off":
                        led.off()
                page = ('<h1>Pico W LED</h1><p>LED: %s</p>'
                        '<a href="/on">On</a> | <a href="/off">Off</a>'
                        % ("on" if led.value() else "off"))
                client.write(b"HTTP/1.1 200 OK\r\nContent-Type: text/html\r\nConnection: close\r\n\r\n")
                client.write(page.encode())
            except OSError:
                pass
            finally:
                client.close()
    finally:
        server.close()
        led.off()
        wlan.active(False)
codeExplanation:
- The station interface joins an existing Wi-Fi network.
- The server reads the requested path and changes LED state.
- The server closes each connection after responding.
troubleshooting:
- question: No local IP prints
  answer: Check 2.4 GHz availability, credentials, firmware and network permissions.
- question: Browser cannot connect
  answer: Check that both devices are on the same trusted network without client isolation. Never open router ports.
faq:
- question: Can I use a non-W Pico?
  answer: No; built-in Wi-Fi is required for this version.
- question: Can I connect this to a pump or appliance?
  answer: No. This is an unauthenticated low-voltage LED demonstration, not a remote actuator controller.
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
- title: MicroPython WLAN reference
  href: https://docs.micropython.org/en/latest/library/network.WLAN.html
  description: Wi-Fi interface and connection methods; consult your installed firmware version.
- title: MicroPython RP2 reference
  href: https://docs.micropython.org/en/latest/rp2/quickref.html
  description: Check pin naming, digital input, PWM and ADC APIs for your installed firmware.
---

## 1. Prepare the board

Use a Wi-Fi-enabled Pico W or Pico 2 W with suitable MicroPython firmware. No breadboard is needed for the onboard LED. Enter your own SSID and password into the variables on your device; do not share the saved file.

## 2. Run on a trusted network

Open the printed local IP in a browser on the same network. This demo supports only an LED, has no authentication, and must not be exposed to the internet. Do not set up port forwarding. Stop the program when finished.

## 3. Send commands

Press On or Off and observe the onboard LED. Change the page heading to personalize the local interface.

> **Build note:** This is an independently prepared learning example. The example has been reviewed for consistency but has not been tested on physical hardware by Engineering Maker Lab. Confirm the board, wiring, module ratings and installed software before running it.
