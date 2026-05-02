import Highcharts from 'highcharts/highstock';
import HighchartsReact from 'highcharts-react-official';
import AnnotationsFactory from 'highcharts/modules/annotations';
import {apikeyPH} from '../../services/apikey';
import {useEffect, useState} from 'react';
AnnotationsFactory(Highcharts);


const ChartHoldingPriceHistory = ({holdingData}) => {
    
    
    const [historicalData, setHistoricalData] = useState([])
    
    const searchedStockSymbol = holdingData?.symbol;
    const toDate = new Date().toISOString().slice(0, 10);
    const fromDate = new Date(Date.now() - (1000 * 60 * 60 * 24 * 120)).toISOString().slice(0, 10);

    const url = searchedStockSymbol
      ? `https://financialmodelingprep.com/stable/historical-price-eod/full?symbol=${searchedStockSymbol}&from=${fromDate}&to=${toDate}&apikey=${apikeyPH}`
      : null;

        
    useEffect(() => {
        if (!url || !apikeyPH) {
            setHistoricalData([]);
            return;
        }

        fetch(url)
        .then(res => res.ok ? res.json() : Promise.resolve([]))
        .then(res => setHistoricalData(Array.isArray(res) ? res : []))
        .catch(() => setHistoricalData([]))
    }, [url]) 
    
    // const purchased = 1635206400000;  //Date.parse(holdingData.purchaseDate)
    // console.log(purchased)

    const datePrice = (Array.isArray(historicalData) ? historicalData : []).map((day) => {
            return ([
                Date.parse(day.date),
                day.adjClose ?? day.close
            ])
        })
        .filter((point) => Number.isFinite(point[0]) && typeof point[1] === 'number')
        .reverse() 
    // console.log(datePrice)  
    
    
        let minMax = {};
    
        function getMinMax(chart) {
          const yMin = Math.min.apply(
              null,
              chart.series[0].processedYData.slice(0, -1)
            ),
            yMax = Math.max.apply(
              null,
              chart.series[0].processedYData.slice(0, -1)
            ),
            maxIndex = chart.series[0].processedYData.indexOf(yMax),
            minIndex = chart.series[0].processedYData.indexOf(yMin);
    
          minMax = {
            xMin: chart.series[0].processedXData[minIndex],
            xMax: chart.series[0].processedXData[maxIndex],
            yMin,
            yMax
          };
        }
    
    
    const options = {
        chart: {
            borderWidth: 1
        },
        title: {
            text: "Previous close prices"
        },
        tooltip: {
            pointFormat: 'Close price: <b>$ {point.y: .2f}</b>'
        },
        xAxis: {
            type: 'datetime'
        },
        rangeSelector: {
            enabled: true
        },
        credits: {
            enabled: false
        },
        series:[
            {
                data: datePrice,
                type: 'area',
                threshold: null,
                fillColor: {
                    linearGradient: {
                        x1: 0,
                        y1: 0,
                        x2: 0,
                        y2: 1
                    },
                    stops: [
                        [0, Highcharts.getOptions().colors[0]],
                        [1, Highcharts.color(Highcharts.getOptions().colors[0]).setOpacity(0).get('rgba')]
                    ]
                }
            },
        ],
        annotations: [{
            draggable:'',
            shapes: [{
                type: 'path',
                points: [
                    annotation => {
                        getMinMax(annotation.chart);

                        return {
                            x: annotation.chart.xAxis[0].min,
                            xAxis: 0,
                            y: (minMax.yMin + minMax.yMax) / 2,
                            yAxis: 0
                        };
                    },
                    annotation => ({
                        x: annotation.chart.xAxis[0].max,
                        xAxis: 0,
                        y: (minMax.yMin + minMax.yMax) / 2,
                        yAxis: 0
                    })
                ]
            }],
            labels: [{
                point: () => ({
                  x: minMax.xMax,
                  xAxis: 0,
                  y: minMax.yMax,
                  yAxis: 0
                }),
                format: 'max close: ${y:.2f}'
              }, {
                point: () => ({
                  x: minMax.xMin,
                  xAxis: 0,
                  y: minMax.yMin,
                  yAxis: 0
                }),
                format: 'min close: ${y:.2f}'
              }, {
                point: annotation => ({
                  x: annotation.chart.xAxis[0].min + 10e7,
                  xAxis: 0,
                  y: (minMax.yMin + minMax.yMax) / 2,
                  yAxis: 0
                }),
                y: 11,
                x: 30,
                clip: false,
                overflow: 'none',
                format: 'avg close: ${y:.2f}'
              },
            ]
        }]
    }

    if (!datePrice.length) {
        return <div style={{ padding: "8px 0" }}>No historical price data available.</div>;
    }

    return (
        <HighchartsReact highcharts={Highcharts} constructorType={'stockChart'} options={options} />
    )
}

export default ChartHoldingPriceHistory;