let chart = null;

// 📊 Load CSV data graph on page load
window.onload = function () {
    loadCSVData();
};

// 🔮 Prediction Form
document.getElementById("predictionForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    const decibel = document.getElementById("decibel").value;
    const traffic = document.getElementById("traffic").value;
    const hour = document.getElementById("hour").value;
    const population = document.getElementById("population").value;

    try {
        const response = await fetch("/predict", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                decibel, traffic, hour, population
            })
        });

        const data = await response.json();

        document.getElementById("result").innerText =
            `Prediction: ${data.prediction} (${data.category})`;

        // 📊 Update chart with prediction
        updateChart(data.prediction);

    } catch (error) {
        document.getElementById("result").innerText =
            "Error: " + error.message;
    }
});


// 📊 Bar Chart for Prediction
function updateChart(value) {
    const ctx = document.getElementById("predictionChart").getContext("2d");

    // Destroy old chart
    if (chart !== null) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Noise Impact"],
            datasets: [{
                label: "Prediction Value",
                data: [value],
                backgroundColor: ["#00c6ff"]
            }]
        },
        options: {
            plugins: {
                legend: {
                    labels: {
                        color: "white"
                    }
                }
            },
            scales: {
                x: {
                    ticks: {
                        color: "white"
                    },
                    title: {
                        display: true,
                        text: "Prediction",
                        color: "white"
                    }
                },
                y: {
                    ticks: {
                        color: "white"
                    },
                    title: {
                        display: true,
                        text: "Value",
                        color: "white"
                    }
                }
            }
        }
    });
}


// 📈 Line Chart from CSV
async function loadCSVData() {
    try {
        const res = await fetch("/data");
        const data = await res.json();

        const decibels = data.map(d => d.decibel_level).slice(0, 20);
        const complaints = data.map(d => d.noise_complaints).slice(0, 20);

        const ctx = document.getElementById("predictionChart").getContext("2d");

        // Destroy previous chart if exists
        if (chart !== null) {
            chart.destroy();
        }

        chart = new Chart(ctx, {
            type: "line",
            data: {
                labels: decibels,
                datasets: [{
                    label: "Noise vs Complaints",
                    data: complaints,
                    borderColor: "#00c6ff",
                    backgroundColor: "rgba(0,198,255,0.2)",
                    fill: true
                }]
            },
            options: {
                plugins: {
                    legend: {
                        labels: {
                            color: "white"
                        }
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: "white",
                            autoSkip: true,
                            maxTicksLimit: 10
                        },
                        title: {
                            display: true,
                            text: "Decibel Level",
                            color: "white"
                        }
                    },
                    y: {
                        ticks: {
                            color: "white"
                        },
                        title: {
                            display: true,
                            text: "Noise Complaints",
                            color: "white"
                        }
                    }
                }
            }
        });

    } catch (error) {
        console.error("Error loading CSV data:", error);
    }
}