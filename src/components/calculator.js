import { useState } from "react";
import "../components/cal.css"
function Calculator() {
    const [result, setResult] = useState("");

    const handlekey = (e) => {
        setResult(result.concat(e.target.name))

    }

    const clear = () => {
        setResult("");
    }

    const backSpace = () => {
        setResult(result.slice(0, result.length - 1));
    }

    const calculate = () => {
        try {
            setResult(eval(result));
        } catch (err) {
            setResult("error");
        }
    }

return <>
    <h1 className="text-center">Calculator</h1>

    <div className='body' style={{ marginLeft: "6vw" }}>
        <div className='display' style={{ alignItems: "center" }} >
            <input className="bg-light" type="text" style={{ width: "308px", border: "2px solid gray" }} value={result} />
            <button onClick={backSpace} className='mt-2 btn btn-primary' style={{ width: "50px" }} variant="contained" color="error">
                C
            </button>
            <button className='mt-2 btn btn-primary' onClick={clear} style={{ marginLeft: "2px" }} variant="contained" color="error">
                Clear
            </button>
        </div>
        <div className='keypad'>
            <div className='button col-lg-12 d-flex'>
                <div className='col-lg-9'>
                    <button name="1" style={{ width: "50px" }} className='key btn btn-dark' onClick={handlekey} variant="outlined" color="secondary">1</button>
                    <button name="2" style={{ width: "50px" }} className='key  btn btn-dark' onClick={handlekey} variant="outlined" color="secondary">2</button>
                    <button name="3" style={{ width: "50px" }} className='key  btn btn-dark' onClick={handlekey} variant="outlined" color="secondary">3</button>
                    <button name="4" style={{ width: "50px" }} className='key  btn btn-dark' onClick={handlekey} variant="outlined" color="secondary">4</button>
                    <button name="5" style={{ width: "50px" }} className='key  btn btn-dark' onClick={handlekey} variant="outlined" color="secondary">5</button>
                    <button name="6" style={{ width: "50px" }} className='key btn btn-dark' onClick={handlekey} variant="outlined" color="secondary">6</button>
                    <button name="7" style={{ width: "50px" }} className='key btn btn-dark' onClick={handlekey} variant="outlined" color="secondary">7</button>
                    <button name="8" style={{ width: "50px" }} className='key btn btn-dark' onClick={handlekey} variant="outlined" color="secondary">8</button>
                    <button name="9" style={{ width: "50px" }} className='key  btn btn-dark' onClick={handlekey} variant="outlined" color="secondary">9</button>
                    <button name="0" style={{ width: "50px" }} className='key  btn btn-dark' onClick={handlekey} variant="outlined" color="secondary">0</button>
                    <button name="." style={{ width: "50px" }} className='key btn btn-dark' onClick={handlekey} variant='outlined' color="secondary">.</button>
                    <button name="=" style={{ width: "50px" }} className='key btn btn-dark' onClick={calculate} variant="outlined" color="secondary">=</button>
                </div>
                <div col-lg-3>
                    <button onClick={handlekey} name="+" className='key btn btn-primary' style={{ width: "80px" }} >+</button>
                    <button onClick={handlekey} name="-" className='key btn btn-primary form-control' style={{ width: "80px" }} variant="outlined" color="secondary">-</button>
                    <button onClick={handlekey} name="/" className='key btn btn-primary form-control' style={{ width: "80px" }} variant="outlined" color="secondary">/</button>
                    <button onClick={handlekey} name="*" className='key btn btn-primary form-control' style={{ width: "80px" }} variant="outlined" color="secondary">x</button>
                </div>
            </div>
        </div>
    </div>

</>
}
export default Calculator;