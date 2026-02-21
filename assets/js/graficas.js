const ctx = document.getElementById('myChart');

new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['GoW Ragnarök', 'Elden Ring', 'Xenoblade 3', 'Stray', 'Horizon FW', 'A Plague Tale'],
        datasets: [{
            label: '# of Votes',
            data: [12, 19, 3, 5, 2, 3],
            borderWidth: 1
        }]
    },
    options: {
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

const config = document.getElementById('grafica2');
const data = {
    labels: [
        'Fuerza',
        'Destreza',
        'Resistencia',
        'Inteligencia',
        'Vigor',
        'Fe',
        'Arcano'
    ],
    datasets: [{
        label: 'Guerrero',
        data: [100, 24, 80, 20, 80, 0, 0],
        fill: true,
        backgroundColor: 'rgba(255, 99, 132, 0.2)',
        borderColor: 'rgb(255, 99, 132)',
        pointBackgroundColor: 'rgb(255, 99, 132)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(255, 99, 132)'
    }, {
        label: 'Mago',
        data: [12, 28, 40, 100, 40, 60, 80],
        fill: true,
        backgroundColor: 'rgba(54, 162, 235, 0.2)',
        borderColor: 'rgb(54, 162, 235)',
        pointBackgroundColor: 'rgb(54, 162, 235)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(54, 162, 235)'
    },
    {
        label: 'Asesino',
        data: [21, 100, 60, 19, 22, 27, 60],
        fill: true,
        backgroundColor: 'rgba(35, 104, 45, 0.2)',
        borderColor: 'rgb(35, 104, 45)',
        pointBackgroundColor: 'rgb(35, 104, 45)',
        pointBorderColor: '#fff',
        pointHoverBackgroundColor: '#fff',
        pointHoverBorderColor: 'rgb(35, 104, 45)'
    }]
};
new Chart(config, {
    type: 'radar',
    data: data,
    options: {
        elements: {
            line: {
                borderWidth: 3
            }
        }
    },
});