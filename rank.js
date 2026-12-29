// Две ранжировки одного набора. Чистые функции можно запустить и в браузере, и в Node.
function rank(items, weights, diversity) {
  const pool = items.filter(i => weights[i.topic] > 0)
  const result = []
  const counts = {}
  while (pool.length) {
    let best
    for (const item of pool) {
      const prior = counts[item.topic] || 0
      const relevance = weights[item.topic] * item.match / 100
      const score = relevance / (1 + prior * diversity / 50)
      if (!best || score > best.score) best = {...item, relevance, prior, score}
    }
    result.push(best)
    counts[best.topic] = best.prior + 1
    pool.splice(pool.findIndex(i => i.id === best.id), 1)
  }
  return result
}

function evaluate(list, size = 5) {
  const head = list.slice(0, size)
  const counts = {}
  let total = 0
  for (const item of head) {
    counts[item.topic] = (counts[item.topic] || 0) + 1
    total += item.relevance
  }
  const n = head.length
  return {
    coverage: Object.keys(counts).length,
    relevance: n ? total / n : 0,
    concentration: n ? Math.max(...Object.values(counts)) / n : 0
  }
}
if (typeof module !== 'undefined') module.exports = {rank, evaluate}
