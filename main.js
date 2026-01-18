let books = [
    { id: 1, title: 'JavaScript для начинающих', pages: 300, genre: 'programming', rating: 4.5 },
    { id: 2, title: 'Властелин колец', pages: 1200, genre: 'fantasy', rating: 4.9 },
    { id: 3, title: 'CSS Глубокое погружение', pages: 500, genre: 'programming', rating: 4.3 },
    { id: 4, title: 'Гарри Поттер', pages: 800, genre: 'fantasy', rating: 4.8 },
    { id: 5, title: 'Алгоритмы на JavaScript', pages: 600, genre: 'programming', rating: 4.7 }
]

let programmingBooks = books.filter(book => book.genre === 'programming')
programmingBooks.sort((a, b) => a.pages - b.pages)
let result = programmingBooks.map(book => ({
  id: `Id - ${book.id}`,
  info: `Книга ${book.title} имеет ${book.pages} страниц и рейтинг ${book.rating}`
}))

console.log(result)
