namespace zippzy {
    // Conexão do Palco com a micro:bit V2 - Simulador de Projetos de Robótica
    // Fica separado do main.ts para o MakeCode não tentar transformar este código em blocos.
    // Grave este programa uma vez. Depois o Palco comanda a placa pelo USB ou pelo Bluetooth.
    const DIG = [DigitalPin.P0, DigitalPin.P1, DigitalPin.P2, DigitalPin.P8, DigitalPin.P12, DigitalPin.P13, DigitalPin.P14, DigitalPin.P15, DigitalPin.P16]
    const ANA = [AnalogPin.P0, AnalogPin.P1, AnalogPin.P2, AnalogPin.P8, AnalogPin.P12, AnalogPin.P13, AnalogPin.P14, AnalogPin.P15, AnalogPin.P16]
    const NUM = [0, 1, 2, 8, 12, 13, 14, 15, 16]
    let lerD: number[] = []
    let lerA: number[] = []
    let trig: number[] = []
    let eco: number[] = []
    let internos = ""
    let ultimo: string[] = []
    let conectado = false
    let ativo = false
    let ultimoComando = 0
    let ultimoTudo = 0
    let gesto = ""
    let ordem = 0
    let bufUSB = ""
    let bufBT = ""
    let pca = false
    let lcd = 0
    let fita: Buffer = null

    function pino(n: number) {
        return NUM.indexOf(n)
    }
    function envia(texto: string) {
        serial.writeString(texto + "\n")
        if (conectado) bluetooth.uartWriteString(texto + "\n")
    }

    // ---------- Robotbit (PCA9685 no endereço 64) ----------
    function escrevePCA(reg: number, valor: number) {
        const b = pins.createBuffer(2)
        b[0] = reg
        b[1] = valor
        pins.i2cWriteBuffer(64, b)
    }
    function canal(c: number, valor: number) {
        if (!pca) {
            pca = true
            escrevePCA(0, 16)
            escrevePCA(254, 121) // 50 Hz
            escrevePCA(0, 0)
            basic.pause(5)
            escrevePCA(0, 161)
        }
        const b = pins.createBuffer(5)
        b[0] = 6 + 4 * c
        b[1] = 0
        b[2] = 0
        b[3] = valor & 255
        b[4] = valor >> 8
        pins.i2cWriteBuffer(64, b)
    }
    function motor(m: number, v: number) {
        const k = Math.min(4095, Math.abs(v) * 16)
        canal((m - 1) * 2, v > 0 ? k : 0)
        canal((m - 1) * 2 + 1, v < 0 ? k : 0)
    }

    // ---------- LEDs RGB da Robotbit (P16, ordem verde, vermelho, azul) ----------
    function rgb(i: number, cor: number) {
        if (!fita) fita = pins.createBuffer(12)
        for (let k = 0; k < 4; k++) if (i < 0 || i == k) {
            fita[k * 3] = (cor >> 8) & 255
            fita[k * 3 + 1] = (cor >> 16) & 255
            fita[k * 3 + 2] = cor & 255
        }
        light.sendWS2812Buffer(fita, DigitalPin.P16)
    }

    // ---------- LCD I2C ----------
    function meio(v: number, rs: number) {
        const b = (v & 240) | 8 | rs
        pins.i2cWriteNumber(lcd, b | 4, NumberFormat.UInt8BE)
        pins.i2cWriteNumber(lcd, b, NumberFormat.UInt8BE)
        control.waitMicros(50)
    }
    function lcdEnvia(v: number, rs: number) {
        meio(v, rs)
        meio((v << 4) & 240, rs)
    }
    function lcdInicia() {
        if (lcd) return
        lcd = pins.i2cReadNumber(63, NumberFormat.UInt8BE) ? 63 : 39
        if (pins.i2cReadNumber(39, NumberFormat.UInt8BE)) lcd = 39
        basic.pause(50)
        meio(48, 0)
        basic.pause(5)
        meio(48, 0)
        meio(48, 0)
        meio(32, 0)
        lcdEnvia(40, 0)
        lcdEnvia(12, 0)
        lcdEnvia(6, 0)
        lcdEnvia(1, 0)
        basic.pause(2)
    }

    // ---------- tela ----------
    function texto(t: string) {
        ordem += 1
        const minha = ordem
        led.stopAnimation()
        control.inBackground(function () {
            if (minha == ordem) basic.showString(t, 120)
        })
    }
    function desenha(bits: number) {
        ordem += 1
        led.stopAnimation()
        for (let i = 0; i < 25; i++) {
            if (bits & (1 << i)) led.plot(i % 5, Math.idiv(i, 5))
            else led.unplot(i % 5, Math.idiv(i, 5))
        }
    }

    function paraTudo() {
        for (let i = 0; i < NUM.length - 1; i++) {
            pins.digitalWritePin(DIG[i], 0)
            pins.digitalReadPin(DIG[i])
        }
        if (pca) for (let c = 0; c < 16; c++) canal(c, 0)
        if (fita) rgb(-1, 0)
        music.stopAllSounds()
        lerD = []
        lerA = []
        trig = []
        eco = []
        internos = ""
        ultimo = []
        ativo = false
    }

    function executa(l: string) {
        const c = l.charAt(0)
        ultimoComando = input.runningTime()
        if (c == "V") {
            envia("V mb 1")
            return
        }
        if (c == "K") return
        if (c == "X") {
            paraTudo()
            return
        }
        ativo = true
        const p = l.split(" ")
        const a = p.length > 1 ? parseInt(p[1]) : 0
        const b = p.length > 2 ? parseInt(p[2]) : 0
        const i = pino(a)
        if (c == "D" && i >= 0) pins.digitalWritePin(DIG[i], b)
        else if (c == "W" && i >= 0) pins.analogWritePin(ANA[i], b)
        else if (c == "S" && i >= 0) pins.servoWritePin(ANA[i], b)
        else if (c == "M" && i >= 0) {
            pins.setPull(DIG[i], b ? PinPullMode.PullUp : PinPullMode.PullNone)
            if (lerD.indexOf(a) < 0) lerD.push(a)
        } else if (c == "A" && a < 3) {
            if (lerA.indexOf(a) < 0) lerA.push(a)
        } else if (c == "U" && i >= 0 && pino(b) >= 0) {
            if (eco.indexOf(b) < 0) {
                trig.push(a)
                eco.push(b)
            }
        } else if (c == "Q") {
            if (internos.indexOf(p[1]) < 0) internos += p[1]
        } else if (c == "T") {
            if (b > 30) music.ringTone(b)
            else music.stopAllSounds()
        } else if (c == "I") desenha(a)
        else if (c == "E") texto(l.substr(2))
        else if (c == "R") motor(a, b)
        else if (c == "G") canal(a + 7, Math.idiv((b * 10 + 600) * 4096, 20000))
        else if (c == "P") rgb(a, b)
        else if (c == "C") {
            lcdInicia()
            lcdEnvia(1, 0)
            basic.pause(2)
        } else if (c == "L") {
            lcdInicia()
            const t = l.substr(3 + p[1].length + p[2].length + 1)
            lcdEnvia(128 | (b * 64 + a), 0)
            for (let k = 0; k < t.length && a + k < 16; k++) lcdEnvia(t.charCodeAt(k), 1)
        }
    }

    // ---------- recebe ----------
    function separa(buf: string): string {
        let f = buf.indexOf("\n")
        while (f >= 0) {
            if (f > 0) executa(buf.substr(0, f))
            buf = buf.substr(f + 1)
            f = buf.indexOf("\n")
        }
        return buf
    }
    serial.redirectToUSB()
    serial.setBaudRate(BaudRate.BaudRate115200)
    serial.setRxBufferSize(128)
    bluetooth.startUartService()
    bluetooth.onBluetoothConnected(function () {
        bufBT = ""
        conectado = true
    })
    bluetooth.onBluetoothDisconnected(function () {
        conectado = false
        paraTudo()
    })
    input.onGesture(Gesture.Shake, function () {
        gesto = "s"
    })

    basic.showIcon(IconNames.Happy)

    control.inBackground(function () {
        while (true) {
            const s = serial.readString()
            if (s.length) bufUSB = separa(bufUSB + s)
            if (conectado) {
                const r = bluetooth.uartReadBuffer()
                if (r.length) bufBT = separa(bufBT + r.toString())
            }
            basic.pause(5)
        }
    })

    // ---------- envia o que mudou ----------
    let saida = ""
    let posicao = 0
    function valor(nome: string, v: number, folga: number, tudo: boolean) {
        const k = posicao++
        const era = ultimo[k] ? parseInt(ultimo[k]) : -99999
        if (tudo || Math.abs(v - era) > folga) {
            ultimo[k] = "" + v
            saida += (saida.length ? " " : "") + nome + ":" + v
            if (saida.length > 40) {
                envia(saida)
                saida = ""
            }
        }
    }
    control.inBackground(function () {
        while (true) {
            basic.pause(conectado ? 60 : 40)
            if (ativo && input.runningTime() - ultimoComando > 4000) paraTudo() // a conversa caiu
            if (!ativo) continue
            const tudo = input.runningTime() - ultimoTudo > 1000
            if (tudo) ultimoTudo = input.runningTime()
            saida = ""
            posicao = 0
            valor("b", (input.buttonIsPressed(Button.A) ? 1 : 0) + (input.buttonIsPressed(Button.B) ? 2 : 0), 0, tudo)
            for (let n of lerD) valor("d" + n, pins.digitalReadPin(DIG[pino(n)]), 0, tudo)
            for (let n of lerA) valor("a" + n, pins.analogReadPin(ANA[n]), 3, tudo)
            for (let k = 0; k < eco.length; k++) {
                const t = DIG[pino(trig[k])]
                pins.digitalWritePin(t, 0)
                control.waitMicros(3)
                pins.digitalWritePin(t, 1)
                control.waitMicros(10)
                pins.digitalWritePin(t, 0)
                valor("u" + eco[k], Math.idiv(pins.pulseIn(DIG[pino(eco[k])], PulseValue.High, 25000) * 10, 58), 0, tudo)
            }
            if (internos.indexOf("x") >= 0) {
                valor("x", input.acceleration(Dimension.X), 15, tudo)
                valor("y", input.acceleration(Dimension.Y), 15, tudo)
            }
            if (internos.indexOf("t") >= 0) valor("t", input.temperature(), 0, tudo)
            if (internos.indexOf("l") >= 0) valor("l", input.lightLevel(), 3, tudo)
            if (internos.indexOf("s") >= 0) valor("s", input.soundLevel(), 3, tudo)
            if (internos.indexOf("c") >= 0) valor("c", input.compassHeading(), 1, tudo)
            if (gesto) {
                saida += (saida.length ? " " : "") + "g:" + gesto
                gesto = ""
            }
            if (saida.length) envia(saida)
        }
    })
}
