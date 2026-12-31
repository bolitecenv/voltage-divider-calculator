# Voltage Divider Calculator

[Open the calculator](https://bolitecenv.github.io/voltage-divider-calculator/)

Static, dependency-free DC calculator in English, Japanese and Simplified Chinese. Open index.html in a browser. Input values stay on the device.

R1 connects VIN to VOUT. R2 and optional RL connect VOUT to ground. With resistance in kΩ and voltage in V, I = VIN / (R1 + R2 ∥ RL) is in mA. VOUT = I × (R2 ∥ RL). R1 dissipates I² × R1 and R2 dissipates VOUT² / R2 in mW.

With 5 V and two 10 kΩ resistors the unloaded output is 2.5 V. Adding a 10 kΩ load reduces it to 1.667 V. This ideal model excludes tolerance, transients and protection circuitry.

Licensed under MIT.

## Offline calculator

Import calculate from calculate.mjs and pass an object containing vin (V), r1 and r2 (Ω), and load (Ω, 0 means open circuit). Returned vout, current, p1 and p2 are in V, A and W. See air-tool.json for an example and the module checksum. Run node test.mjs for examples.
