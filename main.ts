basic.forever(function () {
    if (sonarbit.sonarbit_distance(Distance_Unit.Distance_Unit_cm, DigitalPin.P15) < 10) {
        basic.showIcon(IconNames.Yes)
    } else {
        basic.showIcon(IconNames.Square)
    }
    basic.pause(200)
})
