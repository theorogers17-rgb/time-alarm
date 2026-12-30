input.onLogoEvent(TouchButtonEvent.LongPressed, function () {
    basic.pause(10000)
    music.stopAllSounds()
    basic.clearScreen()
    basic.showIcon(IconNames.Happy)
    music.setVolume(1000000)
    music.play(music.builtinPlayableSoundEffect(soundExpression.yawn), music.PlaybackMode.UntilDone)
    basic.pause(2000)
    music.stopAllSounds()
})
let timer = 6300
basic.forever(function () {
    timer += -1
    basic.showNumber(timer)
    basic.pause(1000)
    if (timer == 0) {
        music.setVolume(1000000)
        music.play(music.tonePlayable(988, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
