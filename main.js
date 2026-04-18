import fs from 'fs';

class City {
    constructor(x, y, name, population) {
        this.x = x;
        this.y = y;
        this.name = name;
        this.population = Number(population);
    }
}

function cityNameReplacer(fileName) {
    let input;
    try {
        input = fs.readFileSync(fileName, 'utf-8');
    } catch {
        throw new Error("No file found");
    }

    const parsedData = input
        .split('\n')
        .filter(e => e[0] != '#' && e.trim() != "")
        .map(e => {
            const [x, y, name, population] = e.split(',')
            return new City(x, y, name, population)
        })
        .sort((a, b) => b.population - a.population)
        .slice(0, 10)
        .reduce((cities, e, index) => {
            cities[e.name] = {"population" : e.population, "rank": index + 1}
            return cities;
        }, {});
    
    return (text) => {
        return Object.keys(parsedData).reduce((result, cityName) => {
            const info = parsedData[cityName];
            const replacement = `${cityName} (${info.rank} місце в ТОП-10 найбільших міст України, населення ${info.population} чоловік)`;
            return result.split(cityName).join(replacement);
        }, text);
    };
}

const foo = cityNameReplacer('input.csv')("Я люблю Київ та Львів");
console.log(foo)

// console.log(foo("Я люблю Київ та Львів"));   
