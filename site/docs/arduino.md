# Arduino and circuits

Aether Code writes Arduino sketches, checks them, and runs them on a **simulated Arduino Uno** wired to a circuit you build on screen: LEDs light, buttons press, servos turn, screens show what the sketch draws. You can learn and test a whole project with no board, no parts and nothing to break.

## Open Arduino

- Click **Arduino** in the dock, or run **Open Arduino** from the command palette.
- Opening an `.ino` file opens it in the Arduino tab.

The tab has the **sketch** (the code) on the left, the **circuit** on the right, and under them **Output**, the **Serial Monitor** and the **Plotter**. The buttons are at the top: **Set up**, **Verify**, **Simulate**, **Power only**, **Examples**, **Live control**, **Save**, and the board.

## Set up (once)

The first time, press **Set up**. Aether downloads **arduino-cli** (the same build engine the Arduino IDE 2 uses) and the AVR boards, about 150 MB, into its own folder. If you already set up the Arduino tools in an earlier Aether, they are used as they are.

- Sketches and libraries go in **Documents\Arduino**, the same place the Arduino IDE uses, so both see the same sketches.
- Libraries a sketch needs are installed by themselves when it is built: `#include <Servo.h>` gets Servo, `#include <DHT.h>` the DHT sensor library, and so on (Servo, LiquidCrystal and LiquidCrystal I2C, Adafruit NeoPixel, SSD1306 and GFX, Keypad, RTClib, Stepper, IRremote, FastLED, MPU6050, AccelStepper, NewPing, Encoder, TM1637, U8g2, OneWire, DallasTemperature, Bounce2, ADXL345, ArduinoJson, MFRC522, HX711, SD and more).

## Write a sketch

A sketch has two parts: `setup()` runs once, `loop()` runs again and again.

```cpp
const int LED = 13;

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(LED, HIGH);
  Serial.println("on");
  delay(500);
  digitalWrite(LED, LOW);
  delay(500);
}
```

The sketch editor is Aether's code editor, with C++ colours, many cursors, find and replace and the rest (see [The code editor](editor.md)). With clangd installed, `.ino` files also get completions and problems.

## Examples

**Examples** opens 25 ready sketches, each with its circuit already wired. Pick one and press **Simulate**.

| No code needed (Power only) | Starters | With parts and screens |
|---|---|---|
| LED and resistor | Hello Serial | Servo sweep |
| Button lights an LED | Blink | Distance sensor |
| Knob dims an LED | Button and LED | Traffic light |
| Switch on and off | Button counter | Buzzer tune |
| | Fade | LCD screen (I2C) |
| | Read a knob | Temperature and humidity |
| | Talk over Serial | NeoPixel ring |
| | | Keypad, Joystick |
| | | OLED screen, Light sensor |
| | | RFID reader, Tilt sensor (ADXL345) |
| | | Motion alarm |

## Verify

**Verify** (**Ctrl+R**) builds the sketch to check it, for the board you picked. Errors go in **Output** and are marked on their lines in the sketch. A good build says how much program memory and RAM it uses.

### Boards

| Board | Notes |
|---|---|
| Arduino Uno | The usual one; the simulator is an Uno |
| Arduino Nano | |
| Arduino Nano (old bootloader) | For older or cheap Nano copies |
| Arduino Mega 2560 | |
| Arduino Leonardo | |
| Arduino Micro | |
| Arduino Pro Mini | |

## Build the circuit

The circuit is on the right. It is kept next to the sketch as `name.circuit.json`, and saved with **Save** (**Ctrl+S**).

### Add parts

Press **Parts** (or **Add a part**), pick a kind, and click a part to drop it in. Parts come in groups:

| Group | Parts |
|---|---|
| Boards | Arduino Uno, Nano, Mega 2560; the breadboard |
| Basics | LED, RGB LED, resistor, push buttons, slide switch, DIP switch (8), potentiometer, slide potentiometer |
| Sound and motion | Buzzer (piezo), servo motor, stepper motor, relay |
| Displays | LCD 16x2 and 20x4 (plain or I2C), OLED 128x64 (I2C), 7-segment and 4-digit 7-segment displays, LED bar graph, NeoPixel, NeoPixel ring (16), NeoPixel matrix 8x8 |
| Sensors | Ultrasonic distance (HC-SR04), temperature and humidity (DHT22), motion (PIR), light (LDR), temperature (NTC), sound, gas (MQ-2), flame, heartbeat, tilt switch, MPU6050 and ADXL345 motion sensors |
| Controls | Joystick, keypad 4x4, rotary encoder, IR receiver, IR remote |
| Modules | Real-time clock (DS1307), RFID reader (RC522) |

### Wires

1. Click a pin to start a wire.
2. Click on empty space to bend it there (as many times as you like).
3. Click another pin to finish it.

Pick the colour of new wires from the ten colours over the circuit. Use red for power, black for ground and other colours for signals, like real builders do: it makes mistakes easy to see.

### Move, turn and remove

| Do | How |
|---|---|
| Move a part | Drag it. Parts dropped on a breadboard plug into its holes; moving the breadboard carries what is plugged in. |
| Turn it | Pick it and press **R** (a quarter turn each time). |
| Flip it | **H**. |
| Delete it | **Delete** (or Backspace). |
| Undo, redo | **Ctrl+Z**, **Ctrl+Y** (or **Ctrl+Shift+Z**). |
| Zoom | The mouse wheel, round the pointer. |
| See it all | **F** fits the circuit in view. |

### The inspector

Pick a part to see its settings: an LED's colour, a resistor's value, an I2C address, and a short note on how to wire it ("The long leg (A, anode) goes to the pin, through a resistor; the short leg (C, cathode) to GND."). While it simulates, sensors get sliders here: distance, temperature, humidity, light, motion and so on.

## Simulate

Press **Simulate** (**F5** in the Arduino tab). Aether builds the sketch and runs it on a simulated ATmega328P, the chip of the Uno, at its real speed (16 MHz). Every part reacts:

- LEDs light and dim (with `analogWrite` too), RGB LEDs mix, bar graphs and 7-segment displays show numbers.
- Click buttons, flip switches, turn knobs and sliders, tap keypad keys, move the joystick. With **Ctrl** held, the mouse wheel turns a rotary encoder.
- Servos and steppers turn; relays click.
- The buzzer plays its note through your speakers (**Sound on / Sound off** switches it).
- LCDs and the OLED show what the sketch writes; NeoPixels light in their colours.
- Sensors read the sliders in the inspector. Click the RFID reader to hold a card (then a key fob) to it, and click the IR remote's keys.
- `Serial.print` goes to the **Serial Monitor**, and what you type there goes to the sketch.

What the simulator runs: `pinMode`, `digitalWrite` and `digitalRead`, `analogRead` and `analogWrite` (PWM), `millis`, `delay`, `Serial` in and out, `attachInterrupt`, `tone`, timers, I2C (`Wire`), SPI and the EEPROM.

If a pin or power is joined straight to GND, a **Short circuit** warning shows. On a real board that could damage it.

Press **Stop** to end the simulation.

### Power only

**Power only** runs the circuit with no program: the Arduino is just a power supply for the 5V and GND rails. Use it to learn how LEDs, resistors, buttons and knobs work on a breadboard before you write code. The four "no code" examples are made for it.

## The Serial Monitor and the Plotter

Under the sketch:

- **Output**: what building said, and errors.
- **Serial Monitor**: what the sketch prints with `Serial.print` and `Serial.println`. Type in the box and press **Send** (or **Enter**) to send text to the sketch (`Serial.read`, `Serial.readStringUntil`). **Clear** empties it.
- **Plotter**: numbers the sketch prints become live lines. Print one or more numbers a line, with commas, or with names:

```cpp
Serial.print("temp:");
Serial.print(t);
Serial.print(",hum:");
Serial.println(h);
```

### Live control

Turn on **Live control**, and what you type in the Serial Monitor runs on the simulated Uno at once, with no sketch to write:

```cpp
pinMode(13, OUTPUT)
digitalWrite(13, HIGH)
analogWrite(9, 128)
analogRead(A0)
tone(8, 440)
noTone(8)
delay(500)
```

Aether builds a small helper sketch for this. It is a quick way to try a part. You need an Arduino Uno in the circuit and the tools set up.

## A real board

**Upload to a real board, and the Serial Monitor for a real board, are coming to Aether Code.** Until then:

1. Write and test the sketch in Aether with the simulator.
2. Open the same sketch (it is in **Documents\Arduino**) in the Arduino IDE.
3. Plug in the board, pick it and its port in the IDE, and press **Upload**.

### Drivers

- An original Uno, Mega or Leonardo works with Windows' own driver.
- Many low-cost Nano and Uno copies use a **CH340** or **CP2102** USB chip. If the board shows no COM port in Windows' Device Manager, install the driver from the chip maker (WCH for CH340, Silicon Labs for CP2102).
- A charge-only USB cable has no data wires. If nothing shows at all, try another cable.

## Safety with real parts

The simulator can't hurt anything. Real parts can, so when you build for real:

- **Unplug the board** (USB and any battery) before you change wires.
- **Always put a resistor in series with an LED** (220 to 1,000 ohms on 5V). Without it, the LED and the pin can burn out.
- **Never join 5V or 3.3V straight to GND.** That is a short circuit; it heats things up and can kill the board or the USB port. The simulator warns you about this, so check there first.
- **A pin gives at most about 20 mA** (40 mA is the absolute limit). Motors, relays, long LED strips and servos under load need their own power supply, with the grounds joined, and a transistor or driver board in between.
- **Put a diode across a relay coil or motor** to take the kick when it switches off.
- **Mind the voltage**: 3.3V parts (many sensors and screens) can be damaged by 5V signals.
- Mains power (wall sockets) is never for a breadboard.

## Files

| File | What it is |
|---|---|
| `name.ino` | The sketch, in a folder of the same name (Arduino's rule) |
| `name.circuit.json` | The circuit beside it: parts, places, wires, settings |
| Documents\Arduino\libraries | The libraries, shared with the Arduino IDE |

## When something goes wrong

| You see | What to do |
|---|---|
| Set up Arduino first | Press **Set up** and wait for the download. |
| Put an Arduino Uno in the circuit first | Simulate and Live control need an Uno: Parts > Boards. |
| An error on a line after Verify | Read it in Output; a missing `;` or bracket is the usual cause. |
| `xxx.h: No such file or directory` | A library Aether does not know: install it from the Arduino IDE's Library Manager into Documents\Arduino\libraries. |
| An LED never lights | Check its legs (the long one toward the pin), the resistor, and that the pin is set with `pinMode(pin, OUTPUT)`. |
| Nothing in the Serial Monitor | Add `Serial.begin(9600);` in `setup()`. |
