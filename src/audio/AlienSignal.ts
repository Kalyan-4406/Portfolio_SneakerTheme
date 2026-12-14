// Original composition: no samples, recordings, or melody from the television theme.
export class AlienSignal {
  private context: AudioContext | null = null
  private master: GainNode | null = null
  private timer: ReturnType<typeof setInterval> | null = null
  private nextTime = 0
  private step = 0
  private volume = 0.22
  private noise: AudioBuffer | null = null
  private readonly stepLength = 60 / 118 / 4

  async play() {
    if (!this.context) {
      this.context = new AudioContext()
      this.master = this.context.createGain()
      this.master.gain.value = this.volume * 0.35
      const compressor = this.context.createDynamicsCompressor()
      this.master.connect(compressor); compressor.connect(this.context.destination)
      this.noise = this.context.createBuffer(1, this.context.sampleRate, this.context.sampleRate)
      const data = this.noise.getChannelData(0)
      let seed = 417
      for (let i = 0; i < data.length; i++) { seed = (seed * 16807) % 2147483647; data[i] = seed / 1073741824 - 1 }
    }
    await this.context.resume()
    if (this.timer) return
    this.nextTime = this.context.currentTime + 0.04
    this.step = 0
    this.schedule()
    this.timer = setInterval(() => this.schedule(), 25)
  }
  async pause() {
    if (this.timer) clearInterval(this.timer)
    this.timer = null
    const context = this.context
    this.context = null; this.master = null; this.noise = null
    await context?.close()
  }
  setVolume(value: number) {
    this.volume = Math.min(1, Math.max(0, value))
    if (this.context && this.master) this.master.gain.setTargetAtTime(this.volume * 0.35, this.context.currentTime, 0.025)
  }
  destroy() { if (this.timer) clearInterval(this.timer); this.timer = null; void this.context?.close(); this.context = null }
  private tone(note: number, time: number, length: number, gain: number, type: OscillatorType) {
    if (!this.context || !this.master) return
    const oscillator = this.context.createOscillator()
    const envelope = this.context.createGain()
    const filter = this.context.createBiquadFilter()
    oscillator.type = type; oscillator.frequency.value = 440 * 2 ** ((note - 69) / 12)
    filter.type = 'lowpass'; filter.frequency.value = type === 'sawtooth' ? 950 : 2400
    envelope.gain.setValueAtTime(0.0001, time)
    envelope.gain.exponentialRampToValueAtTime(gain, time + 0.008)
    envelope.gain.exponentialRampToValueAtTime(0.0001, time + length)
    oscillator.connect(filter); filter.connect(envelope); envelope.connect(this.master)
    oscillator.start(time); oscillator.stop(time + length + 0.02)
    oscillator.onended = () => { oscillator.disconnect(); filter.disconnect(); envelope.disconnect() }
  }
  private drum(time: number, snare: boolean) {
    if (!this.context || !this.master || !this.noise) return
    if (!snare) {
      const oscillator = this.context.createOscillator(), gain = this.context.createGain()
      oscillator.frequency.setValueAtTime(125, time); oscillator.frequency.exponentialRampToValueAtTime(43, time + .13)
      gain.gain.setValueAtTime(.8, time); gain.gain.exponentialRampToValueAtTime(.0001, time + .2)
      oscillator.connect(gain); gain.connect(this.master); oscillator.start(time); oscillator.stop(time + .22)
      oscillator.onended = () => { oscillator.disconnect(); gain.disconnect() }
    } else this.percussion(time, 1400, .27, .12)
  }
  private percussion(time: number, frequency: number, level: number, length: number) {
    if (!this.context || !this.master || !this.noise) return
    const source = this.context.createBufferSource(), filter = this.context.createBiquadFilter(), gain = this.context.createGain()
    source.buffer = this.noise; filter.type = 'highpass'; filter.frequency.value = frequency
    gain.gain.setValueAtTime(level, time); gain.gain.exponentialRampToValueAtTime(.0001, time + length)
    source.connect(filter); filter.connect(gain); gain.connect(this.master); source.start(time); source.stop(time + length)
    source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect() }
  }
  private schedule() {
    if (!this.context || this.context.state !== 'running') return
    const bass = [35, 0, 35, 42, 0, 38, 0, 33, 35, 0, 42, 0, 38, 0, 33, 0]
    const lead = [71, 0, 0, 78, 0, 74, 0, 0, 69, 0, 76, 0, 0, 73, 0, 0]
    while (this.nextTime < this.context.currentTime + .12) {
      const beat = this.step % 16, bar = Math.floor(this.step / 16) % 4
      if (beat % 4 === 0) this.drum(this.nextTime, beat % 8 === 4)
      if (beat % 2 === 0) this.percussion(this.nextTime, 7000, .055, .04)
      if (bass[beat]) this.tone(bass[beat] + (bar === 3 ? -2 : 0), this.nextTime, .14, .19, 'sawtooth')
      if (lead[beat]) this.tone(lead[beat] + (bar === 1 ? 3 : bar === 3 ? -2 : 0), this.nextTime, .2, .07, 'triangle')
      this.nextTime += this.stepLength; this.step++
    }
  }
}
