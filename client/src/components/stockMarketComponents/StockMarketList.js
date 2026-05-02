import StockMarketItem from './StockMarketItem';
import { Table } from 'react-bootstrap';
import './StockMarket.css'


const StockMarketList = ({stocks}) => {

    console.log("StockMarketList", stocks);

    let stockItems

    if (Array.isArray(stocks)) {
        stockItems = stocks.map((stock, index) => {
            if (index > 100){
                return
            };
            return <StockMarketItem stock={stock} index={index} key={index}/>
        });
    } else {
        stockItems = null;
    };


    // table-striped
    return (
        <div>
            {!Array.isArray(stocks) ? (
                <div style={{ padding: "8px 0" }}>
                    Stock list unavailable (check API key / network).
                </div>
            ) : null}
            <Table size="sm" striped hover  className="table">
            <thead className="table-dark" >
            <tr>
                <th>Symbol</th>
                <th>Company name</th>
                <th>Average share price</th>
                <th>Sector</th>
                <th>Industry</th>
                <th>Country</th>
                <th>Add Position</th>
            </tr>
            </thead>
                <tbody>
                    {stockItems}
                </tbody>
            </Table>
        </div>
    );
};

export default StockMarketList;