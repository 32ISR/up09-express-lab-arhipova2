const express = require('express')

const router = express.Router()

let products = [
    {id: 1, title: 'Евгений Онегин', pages: 350, yaer: 1831, genre: 'Роман'},
    {id: 2, title: 'Преступление и наказание', pages: 650, yaer: 1866, genre: 'Роман'},
    {id: 3, title: 'Руслан и Людмила', pages: 250, yaer: 1820, genre: 'Поэма'},
]

router.get('/', (req, res) => {
    res.json(products)
})

//todo: Создание товра
router.post('/', (req, res) => {
    const {title, pages, year, genre} = req.body
    const bewProd = {
        id: Date.now(),
        title: String(title).trim(),
        year: Number(year),
        genre: Number(genre)
    }
    products.push(bewProd)
    res.status(201).json(bewProd)
})

// TODO: найдите товар по id и верните его
router.get('/:id', (req, res) => {
    const id = Number(req.params.id)

    const products = products.find(p => p.id === id)
    if (!products) {
        return res.status(404).json({error: `Книга с id ${id} не найдена`})
    }
    res.json(products)
})

// TODO: обновите товар по id
router.patch('/:id', (req,res) => {
    const index = products.findIndex(p => p.id === Number(req.params.id))
    if (index === -1) {
        return res.status(404).json({error: 'не найдено'})
    }

    const updateProd = {
        ...products[index],
        ...req.body,
    }
    
    products[index] = updateProd
    res.json(updateProd)
})

// TODO: удалите товар по id
router.delete('/:id', (req, res) => {
    const id = Number(req.params.id)
    const products = products.find(p => p.id === id)
    if (!products){
        return res.status(404).json({error: 'Не найдено'})
    }
    products = products.filter(p => p.id !== id)
    res.status(204).end()
})

//Список товаров
router.get('/', (req, res) => {
    res.json(products)
})

module.exports = router