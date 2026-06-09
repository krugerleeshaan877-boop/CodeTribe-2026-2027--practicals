let libraryName = "Roodepan local library";

class Books {
    constructor(title, author, year){
        this.title = title;
        this.author = author;
        this.year = year;
    }
    displaybook() {
        let message = (this.title) (this.author);
               console.log(message)
               console.log(" I Highly reccomend these books")
    }
}

let book1 = new book("The Hobbit", "J.R.R. Tolkien", "1937")
let book2 = new book("AFTER", "Anna Todd", "2014")

