//1. B) filter()

//2.
function one() {
    for (let i = 1; i <= 15; i++) {
        if (i % 2 !== 0) {
            console.log(i * i);
        }
    }
}

//3.
function two(humanos) {
    for (let i = 1; i < humanos.length; i++) {
        if (humanos[i].score > winner.score) {
            winner = humanos[i];
        }
    }
    console.log(`Humanos: ${winner.name} (score: ${winner.score})`);
    return winner.name;
}
const humanos = [
    { name: 'Анна', score: 85 },
    { name: 'Даник', score: 92 },
    { name: 'Витя', score: 78 },
    { name: 'Пётр', score: 95 },
    { name: 'Дима', score: 88 }
];

//4.
function three(numbers){
    const res = numbers.reduce((acc, num) => {
        const q = num % 3;
        acc[q] = acc[q] ? [...acc[q], num] : [num];
        return acc;
    }, {});
    console.log(res);
    return res;
}
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];