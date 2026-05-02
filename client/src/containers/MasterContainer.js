import React, {useState, useEffect} from 'react';
import {getCurrentStocks} from '../services/ApiServices';
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import "./master.css"
import StockMarketContainer from './StockMarketContainer';
import PortfolioContainer from "./PortfolioContainer";
import {fetchedData} from '../components/stockMarketComponents/fetchedData';
import TopBar from '../components/sharedComponents/TopBar';
import SideBar from '../components/sharedComponents/SideBar';
import AuthContainer from './AuthContainer';
import AccountContainer from './AccountContainer';

const MasterContainer = () => {
    const [apiData, setApiData] = useState(fetchedData);
    const [historicalPrices, setHistoricalPrices] = useState(null);
    const [authToken, setAuthToken] = useState(localStorage.getItem('authToken'));

    useEffect(() => {
      if (authToken) {
        getCurrentStocks()
        .then(data => setApiData(data))
      }
    },[authToken]);

    const handleHistPrices = (histPricesObject) => {
      setHistoricalPrices(histPricesObject)
    };

    const handleSignOut = () => {
      localStorage.removeItem('authToken');
      localStorage.removeItem('authUser');
      setAuthToken(null);
    };
  
    return (


    <>


      <Router>
        <TopBar authToken={authToken} onSignOut={handleSignOut} />
          <div className="sidebar-content-container">
            {authToken ? <SideBar/> : null}
            <Routes>
              <Route exact path='/' element={authToken ? <PortfolioContainer apiData={apiData}/> : <Navigate to="/auth" replace />} />
              <Route path='/stockmarket' element={authToken ? <StockMarketContainer stocks={apiData} handleHistPrices={handleHistPrices} historicalPrices={historicalPrices} /> : <Navigate to="/auth" replace />} />
              <Route path='/account' element={authToken ? <AccountContainer /> : <Navigate to="/auth" replace />} />
              <Route path='/auth' element={authToken ? <Navigate to="/" replace /> : <AuthContainer onAuthSuccess={setAuthToken} />} />
            </Routes>
     {/* <div className="main">
     <Header />
      <Router>
        <NavBar />
        <Routes>
          <Route exact path='/' element={<PortfolioContainer apiData={apiData}/>} />
          <Route path='/stockmarket' element={<StockMarketContainer stocks={apiData} handleHistPrices={handleHistPrices} historicalPrices={historicalPrices} />} />
        </Routes>
      </Router>
     </div> */}
    
     </div>
     {/* <Footer /> */}
     </Router>
       
      
    

       
       
       
    
        
    </>
    );
}
 
export default MasterContainer;