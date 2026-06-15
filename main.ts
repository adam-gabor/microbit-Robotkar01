radio.onReceivedValue(function (name, value) {
    if (name == "s") {
        Szervoszam = value
    }
    if (name == "x") {
        if (Szervoszam == 1) {
            Servo1 = Servo1 + value
        }
        if (Szervoszam == 2) {
            Servo2 = Servo2 + value
        }
        if (Szervoszam == 3) {
            Servo3 = Servo3 + value
        }
        if (Szervoszam == 4) {
            Servo4 = Servo4 + value
        }
        if (Szervoszam == 5) {
            Servo5 = Servo5 + value
        }
        if (Szervoszam == 6) {
            Servo6 = Servo6 + value
        }
    }
})
let Szervoszam = 0
let Servo6 = 0
let Servo5 = 0
let Servo4 = 0
let Servo3 = 0
let Servo2 = 0
let Servo1 = 0
radio.setGroup(1)
let controller = PCA9685.chipAddress("0x40")
PCA9685.init(controller, 50)
OLED.init(128, 64)
Servo1 = 112
Servo2 = 99
Servo3 = 94
Servo4 = 105
Servo5 = 105
Servo6 = 95
basic.forever(function () {
    PCA9685.setServoPosition(PCA9685.ServoNum.Servo1, Servo1, controller)
    PCA9685.setServoPosition(PCA9685.ServoNum.Servo2, Servo2, controller)
    PCA9685.setServoPosition(PCA9685.ServoNum.Servo3, Servo3, controller)
    PCA9685.setServoPosition(PCA9685.ServoNum.Servo4, Servo4, controller)
    PCA9685.setServoPosition(PCA9685.ServoNum.Servo5, Servo5, controller)
    PCA9685.setServoPosition(PCA9685.ServoNum.Servo6, Servo6, controller)
})
