// Learning-fit guidance, not inventory, review, price, or commission guarantees.
// Keep this separate from the affiliate URL catalog.
export const productPurchaseGuidance: Readonly<Record<string, readonly string[]>> = {
  'sunfounder-picar-x': [
    'The robotics kit does not include a Raspberry Pi computer. Confirm the supported Pi model, storage, power, and software before buying.',
    'Choose it for robot motion, sensors and vision experiments rather than following our Raspberry Pi Pico breadboard projects unchanged.',
    'Check the exact kit variant and official documentation for the required assembly tools and additional parts.',
  ],
  'sunfounder-ai-fusion-lab-kit': [
    'The kit does not include a Raspberry Pi computer. Confirm the compatible Pi model and exact camera, power and software requirements.',
    'Choose this platform for AI and computer-vision experiments if you are ready to configure a Raspberry Pi operating system and dependencies.',
    'Check any optional AI service, network, account and subscription requirements before deciding what to buy.',
  ],
  'sunfounder-esp32-ultimate-starter-kit': [
    'Check the exact ESP32 board model and programming tools included in the current variant.',
    'Choose it for sensor, output and connected microcontroller projects. ESP32 pinouts and board programming are not interchangeable with Raspberry Pi Pico examples.',
    'Compare the kit contents with your first build and reuse compatible components you already own.',
  ],
  'sunfounder-ultimate-sensor-kit-arduino-uno-r4-minima': [
    'Choose it for Arduino-style sensor experiments; confirm which controller, modules and accessories are included in the current kit.',
    'Follow the official Arduino Uno R4 Minima documentation for pin connections, voltage limits and programming setup.',
    'If you already own a compatible Arduino board, compare the total kit cost and the parts you still need before ordering.',
  ],
};
