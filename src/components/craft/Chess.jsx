import { useEffect, useMemo, useRef, useState } from 'react'
import { Chess } from 'chess.js'
import { chess, puzzles } from '../../data'

const GLYPH = { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' }
const FILES = 'abcdefgh'
const parse = (placement) => placement.split('/').map((r) => [...r].flatMap((ch) => (/\d/.test(ch) ? Array(+ch).fill(null) : [ch])))

function Board({ fen, from, to, sel, targets, hint, onSquare, label }) {
  const grid = parse(fen.split(' ')[0])
  return (
    <div className={`board${onSquare ? ' interactive' : ''}`} role="group" aria-label={label}>
      {grid.flatMap((row, r) => row.map((p, c) => {
        const sq = FILES[c] + (8 - r)
        const cls = ['sq', (r + c) % 2 ? 'dk' : 'lt']
        if (sq === to) cls.push('to')
        if (sq === from) cls.push('from')
        if (sq === sel) cls.push('sel')
        if (sq === hint) cls.push('hint')
        if (targets?.has(sq)) cls.push('move')
        return (
          <div key={sq} className={cls.join(' ')} onClick={onSquare ? () => onSquare(sq) : undefined}>
            {c === 0 && <b className="mono rk">{8 - r}</b>}
            {r === 7 && <b className="mono fl">{FILES[c]}</b>}
            {p && <span className={`pc ${p === p.toUpperCase() ? 'w' : 'b'}`}>{GLYPH[p.toLowerCase()]}</span>}
            {targets?.has(sq) && <i className="hint-dot" aria-hidden="true" />}
          </div>
        )
      }))}
    </div>
  )
}

export default function ChessBoard() {
  const [mode, setMode] = useState('puzzle')

  // --- tactics trainer -------------------------------------------------
  const game = useRef(null)
  if (!game.current) game.current = new Chess(puzzles[0].fen)
  const [pi, setPi] = useState(0)
  const [fen, setFen] = useState(puzzles[0].fen)
  const [sel, setSel] = useState(null)
  const [mark, setMark] = useState({})
  const [status, setStatus] = useState('idle') // idle | wrong | solved | revealed
  const [message, setMessage] = useState('')
  const [hint, setHint] = useState(null)
  const [solved, setSolved] = useState(() => new Set())
  const timers = useRef([])
  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = [] }
  useEffect(() => () => clearTimers(), [])

  const loadPuzzle = (idx) => {
    clearTimers()
    const p = puzzles[idx]
    game.current = new Chess(p.fen)
    setPi(idx); setFen(p.fen); setSel(null); setMark({})
    setStatus('idle'); setMessage(''); setHint(null)
  }

  const runLine = (p) => {
    let delay = 900
    p.line.slice(1).forEach((san) => {
      timers.current.push(setTimeout(() => {
        try {
          const m = game.current.move(san)
          setFen(game.current.fen()); setMark({ from: m.from, to: m.to })
        } catch {}
      }, delay))
      delay += 850
    })
  }

  const onSquare = (sq) => {
    if (mode !== 'puzzle' || status === 'solved' || status === 'revealed') return
    const g = game.current
    const piece = g.get(sq)
    if (sel) {
      const legal = g.moves({ square: sel, verbose: true }).find((m) => m.to === sq)
      if (legal) {
        const p = puzzles[pi]
        if (p.solution.includes(legal.san)) {
          const m = g.move({ from: sel, to: sq, promotion: 'q' })
          setFen(g.fen()); setMark({ from: m.from, to: m.to }); setSel(null); setHint(null)
          setStatus('solved'); setSolved((s) => new Set(s).add(pi)); setMessage(p.explain)
          runLine(p)
        } else {
          setStatus('wrong'); setSel(null); setMark({})
          setMessage(`That is legal, but it is not the tactic. ${p.hint ?? ''}`)
        }
        return
      }
      if (piece && piece.color === g.turn()) { setSel(sq); setHint(null); setStatus('idle'); setMessage(''); return }
      setSel(null)
      return
    }
    if (piece && piece.color === g.turn()) { setSel(sq); setHint(null); setStatus('idle'); setMessage('') }
  }

  const targets = useMemo(() => {
    if (!sel || mode !== 'puzzle' || status === 'solved' || status === 'revealed') return null
    return new Set(game.current.moves({ square: sel, verbose: true }).map((m) => m.to))
  }, [sel, fen, mode, status])

  const showHint = () => {
    const p = puzzles[pi]
    try {
      const g = new Chess(p.fen)
      setHint(g.move(p.solution[0]).from)
    } catch {}
    setSel(null); setStatus('idle'); setMessage(p.hint)
  }

  const reveal = () => {
    const p = puzzles[pi]
    clearTimers()
    try {
      const m = game.current.move(p.solution[0])
      setFen(game.current.fen()); setMark({ from: m.from, to: m.to }); setSel(null); setHint(null)
      setStatus('revealed'); setMessage(p.explain)
      runLine(p)
    } catch {}
  }

  // --- study mode ------------------------------------------------------
  const moves = useMemo(() => { const g = new Chess(); g.loadPgn(chess.pgn); return g.history({ verbose: true }) }, [])
  const [n, setN] = useState(0)
  const [playing, setPlaying] = useState(false)
  const go = (v) => { setPlaying(false); setN(Math.max(0, Math.min(moves.length, v))) }

  useEffect(() => {
    if (!playing || mode !== 'study') return
    const id = setInterval(() => setN((v) => { if (v >= moves.length - 1) setPlaying(false); return Math.min(moves.length, v + 1) }), 1000)
    return () => clearInterval(id)
  }, [playing, moves.length, mode])

  const studyFen = n === 0 ? moves[0].before : moves[n - 1].after
  const studyMark = n > 0 ? { from: moves[n - 1].from, to: moves[n - 1].to } : {}

  const onKey = (e) => {
    if (mode === 'puzzle') {
      if (e.key === 'ArrowRight') { e.preventDefault(); loadPuzzle((pi + 1) % puzzles.length) }
      if (e.key === 'ArrowLeft') { e.preventDefault(); loadPuzzle((pi - 1 + puzzles.length) % puzzles.length) }
      return
    }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(n + 1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(n - 1) }
  }
  const togglePlay = () => { if (!playing && n >= moves.length) setN(0); setPlaying(!playing) }

  const p = puzzles[pi]
  return (
    <div className="two">
      <div className="board-wrap" tabIndex={0} onKeyDown={onKey} data-captures
        aria-label={mode === 'puzzle' ? `${p.title}: ${p.goal} Click a piece, then a highlighted square.` : `${chess.title}. Left and right arrow keys step through the moves.`}>
        <div className="seg mono" role="tablist" aria-label="Chess mode">
          <button role="tab" aria-selected={mode === 'puzzle'} onClick={() => { clearTimers(); setMode('puzzle') }}>Tactics</button>
          <button role="tab" aria-selected={mode === 'study'} onClick={() => { setPlaying(false); setMode('study') }}>Study</button>
        </div>

        {mode === 'puzzle' ? (
          <Board fen={fen} from={mark.from} to={mark.to} sel={sel} targets={targets} hint={hint}
            onSquare={onSquare} label={`Tactics board. ${p.goal}`} />
        ) : (
          <Board fen={studyFen} from={studyMark.from} to={studyMark.to} label={`Board after ${n} half-moves`} />
        )}

        <div className="ctrl">
          {mode === 'puzzle' ? (
            <>
              <button className="btn sm" onClick={() => loadPuzzle(pi)}>Reset</button>
              <button className="btn sm" onClick={showHint} disabled={status === 'solved' || status === 'revealed'}>Hint</button>
              <button className="btn sm" onClick={reveal} disabled={status === 'solved' || status === 'revealed'}>Solution</button>
              <button className="btn sm primary" onClick={() => loadPuzzle((pi + 1) % puzzles.length)}>Next</button>
            </>
          ) : (
            <>
              <button className="btn sm" onClick={() => go(0)} disabled={n === 0}>Reset</button>
              <button className="btn sm" onClick={() => go(n - 1)} disabled={n === 0} aria-label="Previous move">Back</button>
              <button className="btn sm" onClick={() => go(n + 1)} disabled={n === moves.length} aria-label="Next move">Next</button>
              <button className="btn sm primary" onClick={togglePlay}>{playing ? 'Pause' : 'Play'}</button>
            </>
          )}
        </div>
      </div>

      <div>
        {mode === 'puzzle' ? (
          <>
            <div className="puzzle-head">
              <h4>{p.title}</h4>
              <span className="mono muted small">{pi + 1} / {puzzles.length}</span>
            </div>
            <p className="muted small">{p.goal}</p>
            <p className={`small feedback ${status}`} aria-live="polite">
              {message || 'Click a piece, then a highlighted square.'}
            </p>
            <div className="puzzle-nav" role="group" aria-label="Choose a puzzle">
              {puzzles.map((q, idx) => (
                <button key={q.id} className={`chip mono ${idx === pi ? 'on' : ''} ${solved.has(idx) ? 'done' : ''}`}
                  onClick={() => loadPuzzle(idx)} aria-current={idx === pi ? 'true' : undefined}
                  aria-label={`${solved.has(idx) ? 'Solved: ' : ''}Puzzle ${idx + 1}, ${q.title}`}>
                  {solved.has(idx) ? '✓' : String(idx + 1).padStart(2, '0')}
                </button>
              ))}
            </div>
            <details className="idea">
              <summary className="mono small">Why this works</summary>
              <p className="small muted">{p.idea}</p>
            </details>
          </>
        ) : (
          <>
            <h4>{chess.title}</h4>
            <p className="muted small">{chess.note}</p>
            <ol className="san mono">
              {moves.map((m, i) => (
                <li key={i}><button className={n === i + 1 ? 'on' : ''} onClick={() => go(i + 1)}>{i % 2 === 0 ? `${i / 2 + 1}. ` : ''}{m.san}</button></li>
              ))}
            </ol>
            <p className="small comment" aria-live="polite">{chess.comments?.[n] ?? '\u00a0'}</p>
          </>
        )}
      </div>
    </div>
  )
}
