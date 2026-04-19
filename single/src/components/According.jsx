import { useState } from "react";
import initialization from "../data/data.json";

const According = () => {
  const [data] = useState(initialization);
  const [single, setSingle] = useState(null);

  function handleSingle(id) {
    setSingle((prev) => prev === id ? null : id);
  }

  return (
    <div className="accordion">
      {data?.length > 0
        ? data.map((item) => (
            <div key={item.id} className="accordion-item">
              <button
                className="accordion-header"
                onClick={() => handleSingle(item.id)}
              >
                <span className="accordion-question">{item.question}</span>
                <span className="accordion-icon">
                  {single === item.id ? "−" : "+"}
                </span>
              </button>
              <div className={`accordion-content ${single === item.id ? "open" : ""}`}>
                <p>{item.answer}</p>
              </div>
            </div>
          ))
        : null}
    </div>
  );
};

export default According;
