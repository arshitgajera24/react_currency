import axios from "axios";
// https://v6.exchangerate-api.com/v6/6369822e33441ad4b255f567/latest/USD

const api = axios.create({
    baseURL: "https://v6.exchangerate-api.com/v6/6369822e33441ad4b255f567",
})

export const currencyConverter = (fromCurrency,toCurrency,amount) => {
    return api.get(`/pair/${fromCurrency}/${toCurrency}/${amount}`);
}