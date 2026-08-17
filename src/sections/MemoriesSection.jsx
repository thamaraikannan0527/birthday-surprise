import { memories, interludes } from '../data/memories.js'
import MemorySection from '../components/MemorySection.jsx'
import Interlude from '../components/Interlude.jsx'

// indices (0-based, after this memory) where an interlude appears
const INTERLUDE_AFTER = [5, 11, 17]

export default function MemoriesSection() {
  return (
    <section id="memories">
      <div className="memories-intro">
        <span className="eyebrow">Twenty-two</span>
        <p className="display-line">A few of the reasons.<br /><em>There are hundreds more.</em></p>
      </div>

      {memories.map((memory, i) => {
        const interludeIndex = INTERLUDE_AFTER.indexOf(i)
        return (
          <div key={memory.number}>
            <MemorySection memory={memory} index={i} />
            {interludeIndex !== -1 && interludes[interludeIndex] && (
              <Interlude
                line1={interludes[interludeIndex].line1}
                line2={interludes[interludeIndex].line2}
              />
            )}
          </div>
        )
      })}
    </section>
  )
}
