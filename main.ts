input.onButtonPressed(Button.A, function () {
    kBit.led(KBitColor.Green)
})
input.onButtonPressed(Button.B, function () {
    kBit.led(KBitColor.Blue)
})
basic.forever(function () {
    kBit.ledBrightness(255)
})
