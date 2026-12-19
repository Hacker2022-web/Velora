import React from 'react'
import { BookOpen } from 'lucide-react'
import { Modal } from './common'

export function GuideButton({ onClick }) {
  return <button className="guide-button" onClick={onClick}><BookOpen />Guide</button>
}

export function Guide({ close, tryLoop, demoOnly }) {
  return (
    <Modal title="How to use Velora" close={close}>
      <div className="guide">
        <h3>1. Find an account</h3>
        <p>Start with ACC-4100 in the demo, or press <kbd>/</kbd> in the simulator to search.
          Select an account to see its score and the transfers behind each signal.
          Scores of 40 and 70 start the medium and high bands. They help prioritize review.</p>
        <h3>2. Follow the money</h3>
        <p>Choose <b>Replay linked sequence</b> on ACC-4100. Watch the account collect five deposits,
          send money around a loop and split the return into two branches. Use the arrows to step through payments.
          The score covers the entire ledger, even when replay is paused.</p>
        <h3>3. Test a delay with What if</h3>
        <p>Choose <b>What if → Use loop transfer</b> on ACC-4100. Check that you see
          <b> LOOP-12261 · ₹61,000</b>. Keep +60m and select <b>Run simulation</b>.</p>
        <p>The score falls from <b>88 to 12</b>. Delaying the 09:00 deposit instead leaves
          enough qualifying payments for the score to stay at 88. Select the result above the
          graph to compare accounts, then <b>Restore original</b> to try another delay.</p>
        {tryLoop && <button className="primary" onClick={tryLoop}>Try the ₹61,000 delay</button>}
        <details>
          <summary>Graph controls and sound</summary>
          <p>Drag to orbit, Shift-drag to pan, and scroll or pinch to zoom. Choose 1–3 hops
            to change the neighborhood. Click a line to cue a payment. With the graph focused,
            use Space to play or pause and Home to reset. The speaker toggles transfer sounds.</p>
        </details>
        <details>
          <summary>Accounts, communities and flow cases</summary>
          <p>Filter accounts by risk or browse communities of connected accounts. Community
            membership adds no points. Open Flow cases to inspect payments that split and
            rejoin within 30 minutes. Route priority is separate from account risk.</p>
        </details>
        <details>
          <summary>CBI case study</summary>
          <p>Open CBI case study, then Play 3D replay. Select Before alert and advance one
            payment. The forwarded share crosses 80%. This replay uses invented transfers
            to illustrate a reported case.</p>
        </details>
        <details>
          <summary>Data, reviews and reports</summary>
          <p>{demoOnly ? 'The public site uses synthetic data.' : 'Use Import CSV to download the sample or analyze a ledger.'}
            {' '}Review account saves notes in this browser. Open Reviews to revisit them.
            Report exports a PDF or ZIP for the current dataset. Simulation reviews are separate.</p>
        </details>
      </div>
    </Modal>
  )
}
