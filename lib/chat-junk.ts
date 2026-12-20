import type { ChatMessage, LeadData } from './chat'

// Decides whether a chat transcript is junk (gibberish, other-language spam, bot probes) so the
// admin copy email can be skipped. Chats where the visitor left contact details are never junk.

// Common English words. A real question to the lodge almost always uses several of these.
const COMMON_WORDS = new Set(
  (
    'a an the and or but if so to of in on at for from with by about as is are was were be been ' +
    'am do does did have has had can could will would should may might must i me my we our us you ' +
    'your he she it they them their this that these those what when where who why how which there ' +
    'here not no yes hi hello hey thanks thank please just like want need know get join become ' +
    'lodge lodges mason masons masonic freemason freemasons freemasonry meeting meetings event ' +
    'events member members membership time day night week month dinner breakfast bbq tickets ' +
    'information info question questions help any some all more much many one two'
  ).split(' '),
)

const BOT_CONFUSED =
  /\b(not able to understand|unable to understand|(couldn't|could not|can't|cannot|don't|do not) understand)\b/i

export function englishRatio(text: string): { words: number; ratio: number } {
  const words = text.toLowerCase().match(/[\p{L}']+/gu) ?? []
  if (words.length === 0) return { words: 0, ratio: 0 }
  const hits = words.filter((w) => COMMON_WORDS.has(w.replace(/'/g, ''))).length
  return { words: words.length, ratio: hits / words.length }
}

export function isJunkChat(messages: ChatMessage[], lead?: LeadData | null): boolean {
  if (lead && (lead.name || lead.email || lead.phone)) return false

  const visitor = messages.filter((m) => m.role === 'user').map((m) => m.content).join(' ')
  if (!visitor.trim()) return true

  // Mostly non-Latin text.
  const letters = visitor.match(/\p{L}/gu) ?? []
  const latin = visitor.match(/[A-Za-z]/g) ?? []
  if (letters.length >= 10 && latin.length / letters.length < 0.5) return true

  // A long message with almost no common English words.
  const { words, ratio } = englishRatio(visitor)
  if (words >= 6 && ratio < 0.12) return true

  // The bot said it couldn't understand, and the visitor's text is thin on English too. (Checking
  // both keeps a real chat where the bot once asked "which event do you mean?" from being skipped.)
  const botConfused = messages.some((m) => m.role === 'assistant' && BOT_CONFUSED.test(m.content))
  return botConfused && ratio < 0.3
}
