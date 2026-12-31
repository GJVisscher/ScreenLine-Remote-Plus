# ScreenLine Remote Plus

Community Homey app for Pellini ScreenLine blinds using the 433 MHz SL2392S159 protocol.

## Initial scope
- Individual blind channels 1, 2, 3 and 4.
- Group channel 99, documented for operating all four blinds together.
- Up, down and idle/stop command mapping from the original community implementation.
- Homey window-coverings capability.

## Pairing
Pair each blind while the handheld remote is set to the matching channel. Pair channel 99 separately for group control.

## Testing status and limitations
This is an initial port of the public protocol definition and is not yet verified on a Homey Pro 2019 or actual receivers. RF transmission, stop behaviour, and channel 99 operation must be tested on hardware before relying on it. Tilt is not implemented because the available protocol notes do not establish a reliable tilt command mapping.

Independent community project; not affiliated with Pellini.

Original protocol reference: https://github.com/Dijker/net.PelliniScreenLine