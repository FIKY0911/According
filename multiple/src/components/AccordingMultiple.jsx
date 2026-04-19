import { useState } from "react"
import initialization from '../data/data.json'

const AccordingMultiple = () => {
    const [data] =useState(initialization)
    const [multiple, setMultiple] = useState([])

    function handleMultiple(id){
        setMultiple((prev) => {
            if (prev.includes(id)) {
                return prev.filter(item => item !== id)
            } else {
                return [...prev, id]
            }
        })
    }

  return (
    <div className="accordion-wrapper">
        <h2 className="accordion-title">Frequently Asked Questions</h2>
        {
            data?.length> 0 
            ? data.map((item) => (
                <div className="accordion-item" key={item.id}>
                    <button
                    className={`accordion-button ${multiple.includes(item.id) ? 'active' : ''}`}
                    onClick={() => handleMultiple(item.id)}
                    >
                        <span>{item.question}</span>
                        <span className="accordion-icon">{multiple.includes(item.id) ? '−' : '+'}</span>
                    </button>
                    {
                        multiple.includes(item.id) && (
                            <div className="accordion-content">
                                <p>{item.answer}</p>
                            </div>
                        )
                    }
                </div>
            ))
            : null
        }
    </div>
  )
}

export default AccordingMultiple
