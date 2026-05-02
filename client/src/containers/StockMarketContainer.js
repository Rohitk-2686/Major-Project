import React, {useState, useEffect} from 'react';
import StockMarketList from '../components/stockMarketComponents/StockMarketList';
import StockMarketSearch from '../components/stockMarketComponents/StockMarketSearch';
import StockItemDetails from '../components/stockMarketComponents/StockItemDetails';
import FavouriteStock from '../components/stockMarketComponents/FavouriteStock';
import {Row, Col} from "react-bootstrap";
import './StockMarketContainer.css'
import { apikey } from '../services/apikey';


const StockMarketContainer = ({stocks, handleHistPrices, historicalPrices}) => {

    const [searchedStockSymbol, setSearchedStockSymbol] = useState(null);
    const [stockFavourites, setStockFavourites] = useState([]);

    // const [stockDetails, setStockDetails] = useState(fetchedStockDetails);
    // const [stockPrices, setStockPrices] = useState(fetchedStockPrices);

    const [stockDetails, setStockDetails] = useState(null);
    const [stockPrices, setStockPrices] = useState(null);

    useEffect(() => {
        if (searchedStockSymbol){
        if (!apikey) {
            setStockDetails(null);
            setStockPrices(null);
            return;
        }

        const url1 = `https://financialmodelingprep.com/api/v3/profile/${searchedStockSymbol}?apikey=${apikey}`
        fetch(url1)
        .then(res => res.ok ? res.json() : Promise.resolve([]))
        // data[0] - is an object
        .then(data => setStockDetails(Array.isArray(data) ? data[0] : null))

        const url2 = `https://financialmodelingprep.com/api/v3/historical-price-full/${searchedStockSymbol}?timeseries=65&apikey=${apikey}`
        fetch(url2)
        .then(res => res.ok ? res.json() : Promise.resolve({}))
        .then(data => {
            const historical = Array.isArray(data?.historical) ? data.historical : null;
            setStockPrices(historical)
            if (historical) historicStockPrice(historical)
        })}
        // historicStockPrice(stockPrices)
    },[searchedStockSymbol]);


    const historicStockPrice = (stockClosePrices) => {
        const hist30dayPrices = []
        if (Array.isArray(stockClosePrices) && stockClosePrices.length > 0){
            stockClosePrices.forEach((stockPrice) => {
                hist30dayPrices.push(stockPrice.close)
            })
        };
        handleHistPrices({
            symbol: searchedStockSymbol,
            prices: hist30dayPrices
        });
    };

    const handleSearchedStock = (stockName) => {
        console.log("stockName", stockName);
        // Change the state with event.target.value after enter
        setSearchedStockSymbol(stockName)
    };

    const addToFavourites = (favourite) => {
        setStockFavourites([favourite, ...stockFavourites]);
    };

    const displayFavourites = stockFavourites.map((favourite, index) => {
        return <FavouriteStock favourite={favourite} key={index} stockPrices={stockPrices}/>})

    return (
        <>
            <div className='stockmarket-container'>
                {!apikey ? (
                    <div style={{ margin: "10px 0", padding: "10px", background: "#fff3cd", border: "1px solid #ffecb5" }}>
                        FinancialModelingPrep API key missing. Set it in <code>client/src/services/apikey.js</code> to enable stock search and live market lists.
                    </div>
                ) : null}
                <Row>
                    <Col>
                        <StockMarketSearch stocks={stocks} handleSearchedStock={handleSearchedStock}/>
                    </Col>
                </Row>
                <Row>
                    {searchedStockSymbol && stockDetails && stockPrices ? <Col><StockItemDetails symbol={searchedStockSymbol} handleHistPrices={handleHistPrices} historicalPrices={historicalPrices} addToFavourites={addToFavourites} stockPrices={stockPrices} stockDetails={stockDetails}/></Col> : null}
                </Row>

                {displayFavourites}

                <Row>
                    <Col>
                        <StockMarketList stocks={stocks}/>
                    </Col>
                </Row>
            </div>
        </>
    )
}

export default StockMarketContainer;
