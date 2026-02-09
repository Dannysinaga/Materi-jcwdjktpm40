interface ArrayStats{
    lowest : number;
    highest : number;
    average: number;
}

const getStats = function (arr: number[]): ArrayStats {
    let lowest = arr[0];
    let highest = arr[0];
    let sum = 0;

    for (let num of arr) {
        if (num < lowest) lowest = num;
        if (num > highest) highest = num;
        sum += num;
    }

const average = sum / arr.length;
    return {
        lowest: lowest,
        highest: highest,
        average: average
    };
};
const hasil = getStats([12, 5, 23, 18, 4, 45, 32]);
console.log(hasil);


