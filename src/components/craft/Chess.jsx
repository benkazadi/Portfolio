import { useEffect, useMemo, useState } from 'react'
import { Chess } from 'chess.js'
import { chess } from '../../data'

const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }
const parse = (placement) => placement.split('/').map((r) => [...r].flatMap((ch) => (/\d/.test(ch) ? Array(+ch).fill(null) : [ch])))

export default function ChessBoard() {
  const moves = useMemo(() => { const g = new Chess(); g.loadPgn(chess.pgn); return g.history({ verbose: true }) }, [])
  const [n, setN] = useState(0)
  const [playing, setPlaying] = useState(false)
  const go = (v) => { setPlaying(false); setN(Math.max(0, Math.min(moves.length, v))) }

  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => setN((v) => { if (v >= moves.length - 1) setPlaying(false); return Math.min(moves.length, v + 1) }), 1000)
    return () => clearInterval(id)
  }, [playing, moves.length])

  const grid = parse((n === 0 ? moves[0].before : moves[n - 1].after).split(' ')[0])
  const to = n > 0 ? moves[n - 1].to : null, from = n > 0 ? moves[n - 1].from : null
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(n + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(n - 1) }
  }
  const togglePlay = () => { if (!playing && n >= moves.length) setN(0); setPlaying(!playing) }

  return (
    <div className="two">
      <div className="board-wrap" tabIndex={0} onKeyDown={onKey} data-captures aria-label={`${chess.title}. Left and right arrow keys step through the moves.`}>
        <div className="board" role="img" aria-label={`Board after ${n} half-moves`}>
          {grid.flatMap((row, r) => row.map((p, c) => {
            const sq = 'abcdefgh'[c] + (8 - r)
            return (
              <div key={sq} className={`sq ${(r + c) % 2 ? 'dk' : 'lt'} ${sq === to ? 'to' : ''} ${sq === from ? 'from' : ''}`}>
                {c === 0 && <b className="mono rk">{8 - r}</b>}{r === 7 && <b className="mono fl">{'abcdefgh'[c]}</b>}
                {p && <span className={`pc ${p === p.toUpperCase() ? 'w' : 'b'}`}>{GLYPH[p.toLowerCase()]}</span>}
              </div>
            )
          }))}
        </div>
        <div className="ctrl">
          <button className="btn sm" onClick={() => go(0)} disabled={n === 0}>Reset</button>
          <button className="btn sm" onClick={() => go(n - 1)} disabled={n === 0} aria-label="Previous move">Back</button>
          <button className="btn sm" onClick={() => go(n + 1)} disabled={n === moves.length} aria-label="Next move">Next</button>
          <button className="btn sm primary" onClick={togglePlay}>{playing ? 'Pause' : 'Play'}</button>
        </div>
      </div>
      <div>
        <h4>{chess.title}</h4>
        <p className="muted small">{chess.note}</p>
        <ol className="san mono">
          {moves.map((m, i) => (
            <li key={i}><button className={n === i + 1 ? 'on' : ''} onClick={() => go(i + 1)}>{i % 2 === 0 ? `${i / 2 + 1}. ` : ''}{m.san}</button></li>
          ))}
        </ol>
        <p className="small comment" aria-live="polite">{chess.comments?.[n] ?? '\u00a0'}</p>
      </div>
    </div>
  )
}
