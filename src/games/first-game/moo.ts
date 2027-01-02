import hiccup from './hiccup.wav'
import shortSoft from './short-soft.wav'

export function createMoo() {
  const context = new AudioContext()
  const load = (url: string) =>
    fetch(url)
      .then((response) => response.arrayBuffer())
      .then((bytes) => context.decodeAudioData(bytes))
      .catch(() => null)

  const clips = { happy: load(shortSoft), sad: load(hiccup) }

  return {
    resume() {
      if (context.state === 'suspended') void context.resume().catch(() => {})
    },
    async play(mood: 'happy' | 'sad') {
      const buffer = await clips[mood]
      if (!buffer || context.state !== 'running') return
      const source = context.createBufferSource()
      source.buffer = buffer
      if (mood === 'happy') {
        source.connect(context.destination)
        source.start()
        return
      }

      // Let the first moo fall in pitch and fade before the high hiccup.
      const now = context.currentTime
      const gain = context.createGain()
      source.playbackRate.setValueAtTime(1, now)
      source.playbackRate.linearRampToValueAtTime(0.68, now + 0.78)
      gain.gain.setValueAtTime(0.72, now)
      gain.gain.setValueAtTime(0.72, now + 0.55)
      gain.gain.linearRampToValueAtTime(0, now + 0.78)
      source.connect(gain).connect(context.destination)
      source.start(now, 0, 0.67)
    },
    close() {
      void context.close()
    },
  }
}
