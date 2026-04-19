import { useState } from "react";
import initialization from "../data/data.json";

const According = () => {
  const [data] = useState(initialization);
  const [enableMulti, setEnableMulti] = useState(false);
  const [single, setSingle] = useState(false);
  const [multiple, setMultiple] = useState([]);

//   Function untuk singtle
  function handleSingle(id) {
    setSingle((prev) => (prev === id ? null : id));
  }

//   function untuk multiple
  function handleMultiple(id) {
    setMultiple((prev) => (
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    ));
  }

  return (
    <div className="accordion-container">
      <div>
        {/* button untuk mengaktifkan multiple */}
        <button
          className="toggle-btn"
          onClick={() => setEnableMulti(!enableMulti)}>
          {enableMulti ? "Disable" : " Enable"}
        </button>

        <div className="according-container">
            {/* Untuk melooping data dan buttnon question */}
          {data?.length > 0 ? (
            data.map((item) => (
                <div key={item.id} className="according-item">
                    {/* button untuk question */}
                  <button
                    onClick={() =>
                      enableMulti
                        ? handleMultiple(item.id)
                        : handleSingle(item.id)
                    }
                    className={`according-title ${
                      (
                        enableMulti
                          ? multiple.includes(item.id)
                          : single === item.id
                      )
                        ? "active"
                        : ""
                    }`}>
                    <h3>{item.question}</h3>
                    <span className="according-icon">
                      {(
                        enableMulti
                          ? multiple.includes(item.id)
                          : single === item.id
                      )
                        ? "-"
                        : "+"}
                    </span>
                  </button>

                    {/* Untuk menampilkan answer */}
                  {(enableMulti
                    ? multiple.includes(item.id)
                    : single === item.id) && (
                    <div className="according-content active">
                      <p>{item.answer}</p>
                    </div>
                  )}
                </div>
              ),
            )
          ) : (
            <div className="no-data">No data found!</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default According;
