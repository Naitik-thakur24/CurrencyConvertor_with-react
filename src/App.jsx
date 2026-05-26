import { useState } from 'react'
import { InputBox } from './components'
import useCurrencyInfo from './hooks/useCurrencyinfo'
import './App.css'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setFrom] = useState("usd")
  const [to, setTo] = useState("inr")
  const [convertedAmount, setConvertedAmount] = useState(0)

  const currencyInfo = useCurrencyInfo(from)
  const options = Object.keys(currencyInfo)

  const swap = () => {
    setFrom(to)
    setTo(from)
    setConvertedAmount(amount)
    setAmount(convertedAmount)
  }

  const convert = () => {
    if (currencyInfo[to]) {
      setConvertedAmount(amount * currencyInfo[to])
    }
  }

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4"
      style={{
        backgroundImage:
          "url('https://images.pexels.com/photos/17447786/pexels-photo-17447786.jpeg')",
      }}
    >
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative w-full max-w-lg z-10">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8">

          <h1 className="text-4xl font-bold text-white text-center mb-2">
            Currency Converter 💱
          </h1>

          <p className="text-center text-gray-200 mb-8 text-sm">
            Convert live exchange rates instantly
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              convert()
            }}
            className="space-y-4"
          >
            <InputBox
              label="From"
              amount={amount}
              CurrencyOption={options}
              onCurrencyChange={(currency) => setFrom(currency)}
              onAmountChange={(amount) => setAmount(amount)}
              selectCurrency={from}
            />

            <div className="flex justify-center">
              <button
                type="button"
                onClick={swap}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-5 py-2 shadow-lg transition duration-300"
              >
                ⇅ Swap
              </button>
            </div>

            <InputBox
              label="To"
              amount={convertedAmount}
              CurrencyOption={options}
              onCurrencyChange={(currency) => setTo(currency)}
              selectCurrency={to}
              amountDisable
            />

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-3 rounded-xl font-semibold text-lg transition duration-300 shadow-lg"
            >
              Convert {from.toUpperCase()} → {to.toUpperCase()}
            </button>
          </form>

          <p className="text-center text-xs text-gray-300 mt-6">
            Powered by live currency exchange rates
          </p>

        </div>
      </div>
    </div>
  )
}

export default App