/** Synthesised atmosphere only: no copyrighted recordings are embedded. */
class FrequencyEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private started = false
  async toggle(on: boolean) {
    if (!this.started) {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (!Ctx) return false
      this.ctx = new Ctx(); await this.ctx.resume()
      this.master = this.ctx.createGain(); this.master.gain.value = 0.0001; this.master.connect(this.ctx.destination)
      const filter = this.ctx.createBiquadFilter(); filter.type = 'lowpass'; filter.frequency.value = 420; filter.Q.value = 4
      ;[55, 82.41, 110].forEach((f, index) => { const osc = this.ctx!.createOscillator(); const gain = this.ctx!.createGain(); osc.type = index === 0 ? 'sine' : 'triangle'; osc.frequency.value = f; gain.gain.value = index === 0 ? .11 : .028; osc.connect(gain); gain.connect(filter); osc.start() })
      filter.connect(this.master); this.started = true
    }
    this.master!.gain.linearRampToValueAtTime(on ? .45 : .0001, this.ctx!.currentTime + .25)
    return true
  }
  ping(freq = 440, seconds = .35) {
    if (!this.ctx || !this.master) return
    const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain()
    o.type = 'sine'; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(Math.max(60, freq * .58), t + seconds)
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.16, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + seconds)
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + seconds + .04)
  }
}
export const frequency = new FrequencyEngine()
