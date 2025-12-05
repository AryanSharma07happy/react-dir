let movies = [
    {
        id: 1,  
        title: 'Inception',
        Name: 'Christopher Nolan',
        type: 'Sci-Fi',
        length: 148
    },
    {
        id: 2,
        title: 'The Dark Knight',
        Name: 'Christopher Nolan',
        type: 'Action',
        length: 152
    },
    {
        id: 3,
        title: 'Interstellar',
        Name: 'Christopher Nolan',
        type: 'Sci-Fi',
        length: 169
    },
    {
        id: 4,
        title: 'Dunkirk',
        Name: 'Christopher Nolan',
        type: 'War',
        length: 106
    },
    {
        id: 5,
        title: 'Tenet',
        Name: 'Christopher Nolan',
        type: 'Sci-Fi',
        length: 150
    }
];
async function getMovie(id) {
    let pr = new Promise((resolve, reject) => {
        setTimeout(() => {
            let movie = movies.find((movie) => movie.id === id);
            if (movie) {
                resolve(movie);
            } else {
                reject("Movie not found");
            }
        }, 3000);
    });
    return pr;
}
async function getCinemas(movie) {
    let pr = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(['Cinema1', 'Cinema2', 'Cinema3']);
        }, 3000);
    });
    return pr;
}
 
async function getTickets(cinema) {
    let pr = new Promise((resolve, reject) => {
        setTimeout(() => {
            let tickets = {
                gold: 250,
                premium: 200,
                silver: 150
            };
            resolve(tickets);
        });
    });
    return pr;
}
async function manageMovie() {
    try {
        let movie = await getMovie(1);
        console.log(movie);
        let cinemas = await getCinemas(movie);
        console.log(cinemas);
        let tickets = await getTickets(cinemas[0]);
        console.log(tickets);
    } catch (error) {
        console.error(error);
    }
}
manageMovie();