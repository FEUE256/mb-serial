serial2 = ""
serial.set_baud_rate(BaudRate.BAUD_RATE9600)
basic.clear_screen()

def on_forever():
    global serial2
    serial2 = serial.read_line()
    basic.show_string(serial2)
basic.forever(on_forever)
