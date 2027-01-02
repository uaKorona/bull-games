// A low buzzing voice with two resonances opening from “m” into “oo”.
export function moo(context: AudioContext) {
  const time = context.currentTime
  const voice = context.createOscillator()
  voice.type = 'sawtooth'
  voice.frequency.setValueAtTime(106, time)
  voice.frequency.exponentialRampToValueAtTime(154, time + 0.32)
  voice.frequency.exponentialRampToValueAtTime(89, time + 1.35)
  const volume = context.createGain()
  volume.gain.setValueAtTime(0, time)
  volume.gain.linearRampToValueAtTime(0.32, time + 0.18)
  volume.gain.linearRampToValueAtTime(0.24, time + 0.96)
  volume.gain.linearRampToValueAtTime(0, time + 1.35)
  volume.connect(context.destination)
  for (const frequency of [340, 780]) {
    const filter = context.createBiquadFilter()
    filter.type = 'bandpass'
    filter.Q.value = 3
    filter.frequency.setValueAtTime(160, time)
    filter.frequency.exponentialRampToValueAtTime(frequency, time + 0.3)
    voice.connect(filter).connect(volume)
  }
  voice.start(time)
  voice.stop(time + 1.36)
}
