import { DEFAULTS } from './calc.js'

// Parâmetros salvos ficam no navegador (localStorage), um por máquina/navegador.
// Usuários e GB extras são do escritório da proposta, então não entram no salvo.
const KEY = 'mezuri-calculadora-params-v3' // v3: antecipação começa em 0
const OLD_KEYS = ['mezuri-calculadora-params-v2', 'mezuri-calculadora-params'] // versões anteriores: aproveita tudo menos as taxas
const FEE_KEYS = ['feePix', 'feeAnt']
export const PER_PROPOSAL = ['ux', 'gb', 'pay', 'mod']
export const SAVED_KEYS = Object.keys(DEFAULTS).filter((k) => !PER_PROPOSAL.includes(k))

export function loadSaved() {
  try {
    let data = JSON.parse(window.localStorage.getItem(KEY) || 'null')
    for (const old of OLD_KEYS) {
      if (data) break
      data = JSON.parse(window.localStorage.getItem(old) || 'null')
      if (data?.params) FEE_KEYS.forEach((k) => delete data.params[k])
    }
    if (!data || typeof data.params !== 'object') return null
    const params = {}
    for (const k of SAVED_KEYS) if (data.params[k] != null) params[k] = String(data.params[k])
    return { params, savedAt: data.savedAt || null }
  } catch {
    return null
  }
}

export function save(params) {
  const out = {}
  for (const k of SAVED_KEYS) out[k] = params[k]
  const savedAt = new Date().toISOString()
  window.localStorage.setItem(KEY, JSON.stringify({ params: out, savedAt }))
  return { params: out, savedAt }
}

export function clearSaved() {
  try { window.localStorage.removeItem(KEY); OLD_KEYS.forEach((k) => window.localStorage.removeItem(k)) } catch { /* sem storage */ }
}
