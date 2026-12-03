import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, Title);
import React from 'react';

const PieChart = () => {
    const state = {
        labels: [
        "Quotes sòcies",
        "Donacions",
        "Prestació de serveis", 
        "Subvencions públiques", 
        "Subvencions privades"]
        ,
        datasets:[
            {
                label: "Origen dels recursos (%)",
                backgroundColor: [
                    '#f4524d',
                    '#f79468',
                    '#f7be68',
                    '#ebebeb',
                    '#cec2ab'
                ],
                borderColor: "rgba(0, 0, 0, 1)",
                borderWidth: 2,
                data: [9, 7, 7, 57, 20]
            }
        ]
    }
    const options = {
        plugins:{
            legend:{
                display: true,
                position: "bottom"
            },
            title:{
                text: "Origen dels recursos 2019",
                display: true,
                font: { size: 18 }
            }
        }
    }
        return (
            <div className="associat-pie-chart">
                <Pie 
                data={state}
                options={options} />
            </div>
        );
    }

export default PieChart;