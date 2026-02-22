const express = require('express')
const morgan = require('morgan')
const mongoose = require('mongoose')
const Blog = require('./models/blog')

const app = express()

const dbURI = 'mongodb+srv://ovidiusandu38_db_user:yYMNP5NI1W8CfeAk@cluster0.5jlllys.mongodb.net/?appName=Cluster0'
mongoose.connect(dbURI)
        .then((result) => app.listen(8000))
        .catch((err) => console.log(err))

app.set('view engine', 'ejs')

app.use(express.static('public'))
app.use(express.urlencoded({ extended: true }))

app.get('/', (req, res) => {
    res.redirect('/blogs')
})

app.get('/about', (req, res) => {
    res.render('about', { title: "About" })
})

app.get('/blogs/create', (req, res) => {
    res.render('create', { title: "Create new blog" })
})

app.get('/add-blog', (req, res) => {
    const blog = new Blog({
        title: 'new blog',
        snippet: 'about my new blog',
        body: 'more about my new blog'
    })

    blog.save()
        .then((result) => {
            res.send(result)
        })
        .catch((err) => {
            console.log(err)
        })
})

app.get('/blogs', (req, res) => {
    Blog.find().sort({ createdAt: -1 })
        .then((result) => {
            res.render('index', {
                title: 'All Blogs',
                blogs: result,
            })
        })
        .catch((err) => {
            console.log(err)
        })
})

app.get('/single-blog', (req, res) => {
    Blog.findById('6997ff1f3b0e66ee74141ca6')
        .then((result) => {
            res.send(result)
        })
        .catch((err) => {
            console.log(err)
        })

})

app.post('/blogs', (req, res) => {
    const blog = new Blog(req.body)

    blog.save()
        .then((result) => {
            res.redirect('/blogs')
        })
        .catch((err) => {
            console.log(err)
        })
})

app.get('/blogs/:id', (req, res) => {
    const id = req.params.id

    Blog.findById(id)
        .then((result) => {
            res.render('details', {
                blog: result,
                title: 'Blog Details',
            })
        })
        .catch((err) => {
            console.log(err)
        })
})

app.use((req, res) => {
    res.status(404).render('404', { title: "404" })
})