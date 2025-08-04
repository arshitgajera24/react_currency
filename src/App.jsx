import { useState } from "react";
import "./App.css";
import { currencyConverter } from "./api/postApi";

const App = () => {

  const [amount, setAmount] = useState(0);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleConvertCurrency = async () => {
    setLoading(true);
    try 
    {
      const res = await currencyConverter(fromCurrency, toCurrency, amount);
      const { result, conversion_result } = res.data;
      if(result === "success")
      {
        setConvertedAmount(conversion_result);
        setError(null);
      }
      else
      {
        setError("Conversion Failed");
      }
    } 
    catch (error) 
    {
      setError("Error! Conversion Failed");
      console.log(error);
    }
    setLoading(false);
  }

  return (
    <>
    <section className="currency-converter">
      <div className="currency-div">
        <h1>Currency Converter</h1>
        <div>
          <label htmlFor="amount">Amount : 
            <input type="number" placeholder="Enter Amount" id="currency_amount" value={amount === 0 ? null : amount} onChange={(e) => {
              setAmount(e.target.value); 
              setConvertedAmount(null);
            }}/>    
          </label>
        </div>

        <div className="currency-selector">
          <div>
            <label>
              From : 
              <select value={fromCurrency} onChange={(e) => {
                setFromCurrency(e.target.value);
                setConvertedAmount(null);
              }}>
                <option value="USD">US Dollar</option>
                <option value="EUR">Euro</option>
                <option value="INR">Indian Rupee</option>
                <option value="JPY">Japanese Yen</option>
                <option value="GBP">Pound Sterling</option>
                <option value="AUD">Australian Dollar</option>
                <option value="CHF">Swiss Franc</option>
                <option value="CAD">Canadian Dollar</option>
                <option value="HKD">Hong Kong Dollar</option>
                <option value="NZD">New Zealand Dollar</option>
              </select>
            </label>
          </div>

          <div>
            <label>
              To : 
              <select value={toCurrency} onChange={(e) => {
                setToCurrency(e.target.value);
                setConvertedAmount(null);
              }}>
                <option value="INR">Indian Rupee</option>
                <option value="USD">US Dollar</option>
                <option value="EUR">Euro</option>
                <option value="JPY">Japanese Yen</option>
                <option value="GBP">Pound Sterling</option>
                <option value="AUD">Australian Dollar</option>
                <option value="CHF">Swiss Franc</option>
                <option value="CAD">Canadian Dollar</option>
                <option value="HKD">Hong Kong Dollar</option>
                <option value="NZD">New Zealand Dollar</option>
              </select>
            </label>
          </div>
        </div>

        <button disabled={loading || amount <= 0} onClick={handleConvertCurrency}>
          {loading ? "Converting..." : "Convert"}
        </button>
      </div>

      <hr />
      {
        convertedAmount && (
          <div>
            <h2>
              {amount} {fromCurrency} = {convertedAmount.toFixed(2)} {toCurrency}
            </h2>
          </div>
        )
      }

      {
        error && <p>{error}</p>
      }
    </section>

    <footer>
      <hr />
      <p>Code & Design by Arshit Gajera</p>
    </footer>
    </>
  )
}

export default App;