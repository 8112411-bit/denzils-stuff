input.onPinPressed(TouchPin.P0, function () {
    basic.showLeds(`
        # . . # .
        . # # . .
        . # # . .
        . # . # .
        # . . . #
        `)
})
input.onButtonPressed(Button.A, function () {
    basic.showLeds(`
        . # # # .
        . # # # .
        # . # . #
        . # # # .
        . # . # .
        `)
})
input.onPinPressed(TouchPin.P2, function () {
    basic.showLeds(`
        # # # # #
        # # # # .
        # # # . .
        # # . . .
        # . . . .
        `)
})
input.onButtonPressed(Button.AB, function () {
    basic.showLeds(`
        . # . # .
        . # . # .
        # . . . #
        . # # # .
        . . . . .
        `)
})
input.onButtonPressed(Button.B, function () {
    music.play(music.createSoundExpression(WaveShape.Triangle, 5000, 2644, 255, 206, 5000, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
})
input.onPinPressed(TouchPin.P1, function () {
    basic.showLeds(`
        # . . . #
        . # . # .
        . . # . .
        . # . # .
        # . . . #
        `)
})
input.onGesture(Gesture.Shake, function () {
    music.play(music.stringPlayable("E B C5 A B G A F ", 120), music.PlaybackMode.UntilDone)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    basic.showString("hello welcome to denzils micro bit if you want to play a song you press A and if you want to see a image press b to play a song as in a high pitch sound to annoy your brother and A+B will somthing speshal !! and if you shake it you can play a song!!! (not high pitch)!!!!and press pin 0 to show a image press pin 1 to do the same press pin2 to also do the same")
})
music.play(music.stringPlayable("C D E F G A B C5 ", 120), music.PlaybackMode.UntilDone)
basic.showIcon(IconNames.SmallDiamond)
basic.showIcon(IconNames.SmallSquare)
basic.showIcon(IconNames.Square)
basic.showString("hello Denzil")
basic.showString("what are you doing today?")
basic.showString("press logo to go to setting (or) help!")
basic.forever(function () {
    music.play(music.stringPlayable("D C5 G C5 G F G A ", 120), music.PlaybackMode.UntilDone)
})
