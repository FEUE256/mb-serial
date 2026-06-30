// serial.writeLine(serial2)
serial.onDataReceived(serial.delimiters(Delimiters.SemiColon), function () {
    serial.writeString(serial2)
})
let serial2 = ""
serial.setBaudRate(BaudRate.BaudRate9600)
serial.redirectToUSB()
basic.clearScreen()
basic.forever(function () {
    serial2 = serial.readUntil(serial.delimiters(Delimiters.SemiColon))
    basic.showString(serial2)
})
