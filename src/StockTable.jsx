import React, { useState, useEffect } from 'react';

const API_KEY = "RL14EKJKUS10FUF5"; 
const symbols = ["AAPL","GOOGL","MSFT","AMZN"];

export default function StockTable() {
    const [stocks, setStocks] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchStocks = async () => {
            setLoading(true);
            try {
                const data = [];
                for(const symbol of symbols){
                    const res = await fetch(`https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${API_KEY}`);
                    const json = await res.json();
                    const quote = json["Global Quote"];
                    data.push({
                        symbol,
                        price: quote["05. price"],
                        change: quote["10. change percent"]
                    });
                }
                setStocks(data);
            } catch (err) {
                setError("Failed to fetch data");
            }
            setLoading(false);
        }
        fetchStocks();
    }, []);

    if(loading) return <p className="text-center mt-4">Loading...</p>;
    if(error) return <p className="text-center mt-4 text-red-500">{error}</p>;

    return (
        <div className="overflow-x-auto mt-8">
            <table className="min-w-full border border-gray-200">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="py-2 px-4 border">Symbol</th>
                        <th className="py-2 px-4 border">Price</th>
                        <th className="py-2 px-4 border">Change %</th>
                    </tr>
                </thead>
                <tbody>
                    {stocks.map(stock => (
                        <tr key={stock.symbol} className="text-center">
                            <td className="py-2 px-4 border">{stock.symbol}</td>
                            <td className="py-2 px-4 border">{parseFloat(stock.price).toFixed(2)}</td>
                            <td className={`py-2 px-4 border ${stock.change.startsWith('-') ? 'text-red-500' : 'text-green-500'}`}>
                                {stock.change}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}