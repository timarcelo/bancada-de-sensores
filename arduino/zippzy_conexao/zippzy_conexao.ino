// Conexão do Palco com o Arduino Uno - Simulador de Projetos de Robótica
// Grave este programa uma vez. Depois o Palco comanda a placa pelo USB
// ou pelo módulo Bluetooth HC-05 (RX e TX da placa, 9600).
// Usa só bibliotecas que já vêm com a IDE: Servo e Wire.
#include <Servo.h>
#include <Wire.h>

const byte MAXSERVO = 6;
Servo servos[MAXSERVO];
byte pinoServo[MAXSERVO];          // 0 = livre
bool lerDigital[20];
int ultDigital[20];
bool lerAnalogico[6];
int ultAnalogico[6];
byte trig[2], echo_[2];            // dois sensores de distância
byte pinoDht[2];                   // dois DHT11
unsigned long tempoDht[2];
char linha[56];
byte tam = 0;
byte lcd = 0;                      // endereço do LCD, 0 = não iniciado
unsigned long ultimoComando = 0, ultimoEnvio = 0, ultimoTudo = 0, ultimaDistancia = 0;
bool ativo = false, comecou = false;

bool pinoOk(int p) { return p >= 2 && p <= 19; }   // 0 e 1 são da conversa com o computador

void soltaServo(int p) {
  for (byte i = 0; i < MAXSERVO; i++) if (pinoServo[i] == p) { servos[i].detach(); pinoServo[i] = 0; }
}

void paraTudo() {
  for (byte i = 0; i < MAXSERVO; i++) if (pinoServo[i]) { servos[i].detach(); pinoServo[i] = 0; }
  for (byte p = 2; p < 20; p++) { noTone(p); digitalWrite(p, LOW); pinMode(p, INPUT); lerDigital[p] = false; }
  for (byte i = 0; i < 6; i++) lerAnalogico[i] = false;
  for (byte i = 0; i < 2; i++) { trig[i] = 0; echo_[i] = 0; pinoDht[i] = 0; }
  ativo = false;
}

// ---------- envio ----------
void comeca() { if (comecou) Serial.write(' '); comecou = true; }
void envia(char tipo, int n, long v) { comeca(); Serial.print(tipo); Serial.print(n); Serial.print(':'); Serial.print(v); }

// ---------- LCD I2C (PCF8574) ----------
bool lcdByte(byte v) { Wire.beginTransmission(lcd); Wire.write(v); return Wire.endTransmission() == 0; }
void lcdMeio(byte v, byte rs) { byte b = (v & 0xF0) | 0x08 | rs; lcdByte(b | 0x04); delayMicroseconds(2); lcdByte(b); delayMicroseconds(50); }
void lcdEnvia(byte v, byte rs) { lcdMeio(v, rs); lcdMeio(v << 4, rs); }
bool lcdInicia() {
  if (lcd) return true;
  Wire.begin();
#if defined(WIRE_HAS_TIMEOUT)
  Wire.setWireTimeout(3000, true);
#endif
  const byte ends[2] = {0x27, 0x3F};
  for (byte i = 0; i < 2; i++) { lcd = ends[i]; if (lcdByte(0x08)) break; lcd = 0; }
  if (!lcd) return false;
  delay(50);
  lcdMeio(0x30, 0); delay(5); lcdMeio(0x30, 0); delay(1); lcdMeio(0x30, 0); lcdMeio(0x20, 0);
  lcdEnvia(0x28, 0); lcdEnvia(0x0C, 0); lcdEnvia(0x06, 0); lcdEnvia(0x01, 0); delay(2);
  return true;
}

// ---------- sensores ----------
long distancia(byte t, byte e) {   // décimos de centímetro, 0 = nada por perto
  digitalWrite(t, LOW); delayMicroseconds(3); digitalWrite(t, HIGH); delayMicroseconds(10); digitalWrite(t, LOW);
  unsigned long us = pulseIn(e, HIGH, 25000UL);
  return us * 10 / 58;
}

int nivel(byte p, byte v, unsigned int limite) {   // espera o pino sair do nível v e devolve os microssegundos
  unsigned long t = micros();
  while (digitalRead(p) == v) if (micros() - t > limite) return -1;
  return micros() - t;
}
bool dht(byte p, int &temp, int &umid) {
  byte d[5] = {0, 0, 0, 0, 0};
  pinMode(p, OUTPUT); digitalWrite(p, LOW); delay(20); pinMode(p, INPUT_PULLUP); delayMicroseconds(30);
  if (nivel(p, LOW, 120) < 0 || nivel(p, HIGH, 120) < 0) return false;
  for (byte i = 0; i < 40; i++) {
    int baixo = nivel(p, LOW, 100), alto = nivel(p, HIGH, 120);
    if (baixo < 0 || alto < 0) return false;
    d[i / 8] = (d[i / 8] << 1) | (alto > baixo);
  }
  if ((byte)(d[0] + d[1] + d[2] + d[3]) != d[4]) return false;
  umid = d[0]; temp = (d[3] & 0x80) ? -(int)d[2] : d[2];
  return true;
}

// ---------- comandos ----------
int proximo(char *&s) { while (*s == ' ') s++; int v = atoi(s); while (*s && *s != ' ') s++; return v; }

void executa(char *s) {
  char c = *s++;
  ultimoComando = millis();
  if (c == 'V') { Serial.println(F("V uno 1")); comecou = false; return; }
  if (c == 'X') { paraTudo(); return; }
  if (c == 'K') return;
  ativo = true;
  if (c == 'C') { if (lcdInicia()) { lcdEnvia(0x01, 0); delay(2); } return; }
  int a = proximo(s), b = proximo(s);
  switch (c) {
    case 'D': if (pinoOk(a)) { soltaServo(a); noTone(a); pinMode(a, OUTPUT); digitalWrite(a, b ? HIGH : LOW); } break;
    case 'W': if (pinoOk(a)) { soltaServo(a); pinMode(a, OUTPUT); analogWrite(a, constrain(b, 0, 255)); } break;
    case 'T': if (pinoOk(a)) { if (b > 30) tone(a, b); else { noTone(a); digitalWrite(a, LOW); } } break;
    case 'S':
      if (pinoOk(a)) {
        int k = -1;
        for (byte i = 0; i < MAXSERVO; i++) if (pinoServo[i] == a) k = i;
        if (k < 0) for (byte i = 0; i < MAXSERVO; i++) if (!pinoServo[i]) { k = i; break; }
        if (k >= 0) { if (pinoServo[k] != a) { pinoServo[k] = a; servos[k].attach(a); } servos[k].write(constrain(b, 0, 180)); }
      }
      break;
    case 'M': if (pinoOk(a)) { pinMode(a, b ? INPUT_PULLUP : INPUT); lerDigital[a] = true; ultDigital[a] = -1; } break;
    case 'A': if (a >= 0 && a < 6) { lerAnalogico[a] = true; ultAnalogico[a] = -100; } break;
    case 'U':
      if (pinoOk(a) && pinoOk(b)) {
        byte i = echo_[0] && echo_[0] != b ? 1 : 0;
        trig[i] = a; echo_[i] = b; pinMode(a, OUTPUT); pinMode(b, INPUT);
      }
      break;
    case 'H': if (pinoOk(a)) { byte i = pinoDht[0] && pinoDht[0] != a ? 1 : 0; pinoDht[i] = a; tempoDht[i] = millis() - 1500; pinMode(a, INPUT_PULLUP); } break;
    case 'L':                       // L coluna linha texto
      if (lcdInicia()) {
        if (*s == ' ') s++;
        lcdEnvia(0x80 | ((b ? 0x40 : 0) + constrain(a, 0, 15)), 0);
        for (byte i = a; *s && i < 16; i++) lcdEnvia(*s++, 1);
      }
      break;
  }
}

void setup() { Serial.begin(9600); }

void loop() {
  while (Serial.available()) {
    char c = Serial.read();
    if (c == '\n') { linha[tam] = 0; if (tam) executa(linha); tam = 0; }
    else if (c != '\r' && tam < sizeof(linha) - 1) linha[tam++] = c;
  }
  unsigned long agora = millis();
  if (ativo && agora - ultimoComando > 4000) paraTudo();   // a conversa caiu: desliga motores e LEDs
  if (!ativo || agora - ultimoEnvio < 50) return;
  ultimoEnvio = agora;
  bool tudo = agora - ultimoTudo > 1000;
  if (tudo) ultimoTudo = agora;
  for (byte p = 2; p < 20; p++) if (lerDigital[p]) { int v = digitalRead(p); if (tudo || v != ultDigital[p]) { ultDigital[p] = v; envia('d', p, v); } }
  for (byte i = 0; i < 6; i++) if (lerAnalogico[i]) { int v = analogRead(A0 + i); if (tudo || abs(v - ultAnalogico[i]) > 2) { ultAnalogico[i] = v; envia('a', i, v); } }
  if (echo_[0] && agora - ultimaDistancia > 90) {
    static byte vez = 0;
    ultimaDistancia = agora;
    vez = echo_[1] ? !vez : 0;
    envia('u', echo_[vez], distancia(trig[vez], echo_[vez]));
  }
  for (byte i = 0; i < 2; i++) if (pinoDht[i] && agora - tempoDht[i] > 2100) {
    int t, u;
    tempoDht[i] = agora;
    if (dht(pinoDht[i], t, u)) { envia('t', pinoDht[i], t); envia('h', pinoDht[i], u); }
    break;
  }
  if (comecou) { Serial.println(); comecou = false; }
}
