# ScreenLine Remote Plus

Community Homey app for Pellini ScreenLine blinds using the 433 MHz SL2392S159 protocol.

## Initial scope
- Individual blind channels 1, 2, 3 and 4.
- Group channel 99, encoded as the remote's all-blinds/group command.
- Up, down and idle/stop command mapping from the original community implementation.
- Homey window-coverings capability. Homey provides the standard capability Flow cards for this control.

## Pairing
Pair each blind while the handheld remote is set to the matching channel. Pair channel 99 separately for group control.

## Testing status and limitations
Version 0.1.1 fixes preservation of the two command-dependent payload bits and maps the all-blinds RF frame to channel 99. This is still an unverified protocol port: it has not yet been built/validated with the Homey CLI or tested transmitting on a Homey Pro 2019 and actual receivers. RF transmission, stop behaviour, and channel 99 operation must be tested on hardware before relying on it. Tilt is not implemented because the available protocol notes do not establish a reliable tilt command mapping.

Independent community project; not affiliated with Pellini.

Original protocol reference: https://github.com/Dijker/net.PelliniScreenLine
