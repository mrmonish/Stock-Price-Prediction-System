/* =========================================================
   STOCK PRICE PREDICTION SYSTEM
   Frontend Prototype JavaScript
========================================================= */


/* =========================================================
   PAGE NAVIGATION
========================================================= */

const navItems = document.querySelectorAll(".nav-item");
const pages = document.querySelectorAll(".page");

const pageTitles = {

    dashboard: {
        title: "Dashboard",
        subtitle: "Overview of your stock prediction system"
    },

    historical: {
        title: "Historical Data",
        subtitle: "Explore historical market information"
    },

    prediction: {
        title: "Price Prediction",
        subtitle: "Machine learning based prediction"
    },

    performance: {
        title: "Model Performance",
        subtitle: "Evaluate prediction accuracy"
    },

    settings: {
        title: "Settings",
        subtitle: "Configure prediction system"
    },

    about: {
        title: "About Project",
        subtitle: "Learn about the Stock Price Prediction System"
    }

};


navItems.forEach(item => {

    item.addEventListener("click", () => {

        const pageName = item.dataset.page;

        openPage(pageName);

    });

});


function openPage(pageName) {

    /* Remove active state */

    navItems.forEach(item => {
        item.classList.remove("active");
    });


    /* Find matching navigation */

    const selectedNav = document.querySelector(
        `.nav-item[data-page="${pageName}"]`
    );

    if (selectedNav) {
        selectedNav.classList.add("active");
    }


    /* Hide all pages */

    pages.forEach(page => {
        page.classList.remove("active-page");
    });


    /* Show selected page */

    const selectedPage = document.getElementById(pageName);

    if (selectedPage) {
        selectedPage.classList.add("active-page");
    }


    /* Update header */

    if (pageTitles[pageName]) {

        document.getElementById("pageTitle").textContent =
            pageTitles[pageName].title;

        document.getElementById("pageSubtitle").textContent =
            pageTitles[pageName].subtitle;

    }


    /* Scroll to top */

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });


    /* Mobile sidebar close */

    document.querySelector(".sidebar")
        .classList.remove("mobile-open");


    /* Load page-specific charts */

    if (pageName === "historical") {
        createHistoricalChart();
    }

    if (pageName === "performance") {
        createPerformanceChart();
    }
}


/* =========================================================
   STOCK DATA
========================================================= */

const stockData = {

    AAPL: {
        name: "Apple Inc.",
        price: 182.63,
        prediction: 187.42
    },

    MSFT: {
        name: "Microsoft Corp.",
        price: 421.56,
        prediction: 428.21
    },

    GOOGL: {
        name: "Alphabet Inc.",
        price: 176.82,
        prediction: 181.40
    },

    TSLA: {
        name: "Tesla Inc.",
        price: 248.98,
        prediction: 256.31
    },

    NVDA: {
        name: "NVIDIA Corp.",
        price: 118.22,
        prediction: 123.74
    },

    "TCS.NS": {
        name: "Tata Consultancy Services",
        price: 3925.40,
        prediction: 3988.20
    },

    "RELIANCE.NS": {
        name: "Reliance Industries",
        price: 1428.30,
        prediction: 1452.90
    }

};


/* =========================================================
   CHANGE STOCK
========================================================= */

function changeStock() {

    const select = document.getElementById("stockSelect");

    const symbol = select.value;

    const stock = stockData[symbol];

    if (!stock) return;


    document.getElementById("currentPrice").textContent =
        formatCurrency(stock.price);

    document.getElementById("predictedPrice").textContent =
        formatCurrency(stock.prediction);

    document.getElementById("bigPrediction").textContent =
        formatCurrency(stock.prediction);


    showNotification(
        `${symbol} selected successfully`
    );


    updatePredictionChart();
}


/* =========================================================
   CURRENCY FORMAT
========================================================= */

function formatCurrency(value) {

    if (value > 1000) {

        return "₹" +
            value.toLocaleString(
                "en-IN",
                {
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2
                }
            );

    }

    return "$" +
        value.toFixed(2);
}


/* =========================================================
   CHART DATA
========================================================= */

function createDates(number) {

    const dates = [];

    for (let i = number - 1; i >= 0; i--) {

        const date = new Date();

        date.setDate(
            date.getDate() - i
        );

        dates.push(
            date.toLocaleDateString(
                "en-US",
                {
                    month: "short",
                    day: "numeric"
                }
            )
        );
    }

    return dates;
}


function createPriceData(number, basePrice) {

    const data = [];

    let price = basePrice;

    for (let i = 0; i < number; i++) {

        price +=
            (Math.random() - 0.48) * 4;

        data.push(
            Number(price.toFixed(2))
        );
    }

    return data;
}


/* =========================================================
   MAIN PREDICTION CHART
========================================================= */

let predictionChart;


function createPredictionChart() {

    const canvas =
        document.getElementById(
            "predictionChart"
        );

    if (!canvas) return;


    const ctx = canvas.getContext("2d");

    const labels = createDates(30);

    const actual =
        createPriceData(30, 175);

    const predicted =
        actual.map(
            value =>
                Number(
                    (
                        value +
                        (Math.random() - 0.5) * 5
                    ).toFixed(2)
                )
        );


    predictionChart =
        new Chart(ctx, {

            type: "line",

            data: {

                labels: labels,

                datasets: [

                    {
                        label: "Actual Price",

                        data: actual,

                        borderColor: "#4f8cff",

                        backgroundColor:
                            "rgba(79,140,255,0.08)",

                        borderWidth: 2,

                        tension: 0.35,

                        fill: true,

                        pointRadius: 0
                    },

                    {
                        label: "Predicted Price",

                        data: predicted,

                        borderColor: "#9b7cff",

                        borderWidth: 2,

                        borderDash: [5, 5],

                        tension: 0.35,

                        pointRadius: 0
                    }

                ]

            },

            options: chartOptions()

        });

}


function chartOptions() {

    return {

        responsive: true,

        maintainAspectRatio: false,

        plugins: {

            legend: {

                labels: {
                    color: "#9ca9bd",
                    font: {
                        size: 10
                    }
                }

            }

        },

        scales: {

            x: {

                ticks: {
                    color: "#71839c",
                    maxTicksLimit: 8
                },

                grid: {
                    color: "rgba(255,255,255,0.04)"
                }

            },

            y: {

                ticks: {
                    color: "#71839c"
                },

                grid: {
                    color: "rgba(255,255,255,0.04)"
                }

            }

        }

    };

}


/* =========================================================
   HISTORICAL CHART
========================================================= */

let historicalChart;


function createHistoricalChart() {

    if (historicalChart) {
        historicalChart.destroy();
    }


    const canvas =
        document.getElementById(
            "historicalChart"
        );

    if (!canvas) return;


    const ctx = canvas.getContext("2d");

    const labels = createDates(30);

    const prices =
        createPriceData(30, 170);


    historicalChart =
        new Chart(ctx, {

            type: "line",

            data: {

                labels: labels,

                datasets: [

                    {
                        label: "Closing Price",

                        data: prices,

                        borderColor: "#4f8cff",

                        backgroundColor:
                            "rgba(79,140,255,0.10)",

                        fill: true,

                        tension: 0.35,

                        pointRadius: 0
                    }

                ]

            },

            options: chartOptions()

        });


    generateTable();

}


/* =========================================================
   HISTORICAL TABLE
========================================================= */

function generateTable() {

    const table =
        document.getElementById(
            "stockTable"
        );

    if (!table) return;


    table.innerHTML = "";
    

    const prices =
        createPriceData(10, 175);


    for (let i = 0; i < 10; i++) {

        const price = prices[i];

        const open =
            price - Math.random() * 3;

        const high =
            price + Math.random() * 4;

        const low =
            price - Math.random() * 4;

        const volume =
            Math.floor(
                20 +
                Math.random() * 80
            ) + "M";


        const date = new Date();

        date.setDate(
            date.getDate() - i
        );


        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td>
                ${date.toLocaleDateString()}</td>

            <td>
                $${open.toFixed(2)}
            </td>

            <td>
                $${high.toFixed(2)}
            </td>

            <td>
                $${low.toFixed(2)}
            </td>

            <td>
                $${price.toFixed(2)}
            </td>

            <td>
                ${volume}
            </td>

        `;


        table.appendChild(row);
    }

    
}



/* =========================================================
   PERFORMANCE CHART
========================================================= */

let performanceChart;


function createPerformanceChart() {

    if (performanceChart) {
        performanceChart.destroy();
    }


    const canvas =
        document.getElementById(
            "performanceChart"
        );

    if (!canvas) return;


    const ctx = canvas.getContext("2d");

    const labels = createDates(30);

    const actual =
        createPriceData(30, 175);

    const predicted =
        actual.map(
            value =>
                Number(
                    (
                        value +
                        (Math.random() - 0.5) * 4
                    ).toFixed(2)
                )
        );


    performanceChart =
        new Chart(ctx, {

            type: "line",

            data: {

                labels: labels,

                datasets: [

                    {
                        label: "Actual",

                        data: actual,

                        borderColor: "#28d17c",

                        borderWidth: 2,

                        tension: 0.3,

                        pointRadius: 0
                    },

                    {
                        label: "Predicted",

                        data: predicted,

                        borderColor: "#9b7cff",

                        borderWidth: 2,

                        borderDash: [6, 4],

                        tension: 0.3,

                        pointRadius: 0
                    }

                ]

            },

            options: chartOptions()

        });

}


/* =========================================================
   UPDATE CHART RANGE
========================================================= */

function updateChart() {

    const range =
        Number(
            document.getElementById(
                "chartRange"
            ).value
        );


    if (predictionChart) {

        const labels =
            createDates(range);

        const actual =
            createPriceData(range, 175);

        const predicted =
            actual.map(
                value =>
                    value +
                    (Math.random() - 0.5) * 5
            );


        predictionChart.data.labels =
            labels;

        predictionChart.data.datasets[0].data =
            actual;

        predictionChart.data.datasets[1].data =
            predicted;

        predictionChart.update();

    }

}


/* =========================================================
   UPDATE PREDICTION CHART
========================================================= */

function updatePredictionChart() {

    if (!predictionChart) return;

    const symbol =
        document.getElementById(
            "stockSelect"
        ).value;

    const stock =
        stockData[symbol];

    if (!stock) return;


    const base =
        stock.price - 8;


    const actual =
        createPriceData(30, base);


    const predicted =
        actual.map(
            value =>
                value +
                (Math.random() - 0.5) * 5
        );


    predictionChart.data.datasets[0].data =
        actual;

    predictionChart.data.datasets[1].data =
        predicted;

    predictionChart.update();

}


/* =========================================================
   GENERATE PREDICTION
========================================================= */

function generatePrediction() {

    const symbol =
        document.getElementById(
            "stockSelect"
        ).value;


    const stock =
        stockData[symbol];


    if (!stock) return;


    const randomVariation =
        (Math.random() - 0.5) * 5;


    const prediction =
        stock.prediction +
        randomVariation;


    document.getElementById(
        "bigPrediction"
    ).textContent =
        formatCurrency(prediction);


    showNotification(
        "New prediction generated successfully!"
    );

}


/* =========================================================
   NOTIFICATION
========================================================= */

function showNotification(message = "No new notifications") {

    const notification =
        document.createElement("div");


    notification.textContent =
        message;


    notification.style.position =
        "fixed";

    notification.style.bottom =
        "25px";

    notification.style.right =
        "25px";

    notification.style.padding =
        "14px 18px";

    notification.style.background =
        "#142238";

    notification.style.border =
        "1px solid #2b4160";

    notification.style.color =
        "#ffffff";

    notification.style.borderRadius =
        "10px";

    notification.style.fontSize =
        "12px";

    notification.style.zIndex =
        "9999";

    notification.style.boxShadow =
        "0 10px 30px rgba(0,0,0,0.3)";


    document.body.appendChild(
        notification
    );


    setTimeout(() => {

        notification.remove();

    }, 2500);

}


/* =========================================================
   MOBILE MENU
========================================================= */

const mobileMenu =
    document.getElementById(
        "mobileMenu"
    );


mobileMenu.addEventListener(
    "click",
    () => {
        document.querySelector(
            ".sidebar"
        ).classList.toggle(
            "mobile-open"
        );

    }
);


/* =========================================================
   INITIALIZATION
========================================================= */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        createPredictionChart();

        generateTable();

    }
);
