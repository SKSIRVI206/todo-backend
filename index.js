//import express use Esm
import express, { json } from 'express'

const app = express()
const port = 3000;

app.use(express.json())

//todos data
const todos = [
    {
        id:1,
        title:'Learn Html',
        completed:false
    },
    {
        id:2,
        title:'learn Css',
        completed:false
    },
    {
        id:3,
        title:'Learn Javascript',
        completed:true
    }
];
// api end point

// api for home page
//http://localhost:${port}
app.get('/', (req, res) => {
  res.send('Home Page')
})

// api for get all todos
// http://localhost:${port}/todos
// method: Get
app.get('/todos',(req, res)=>{
    res.status(200).json(todos);
})

// api for create todo
// http://localhost:${port}/todos
// Method: POST
app.post('/todos', (req, res)=>{
    const todoData = req.body;
    const newTodo = {...todoData};
    newTodo.id = Date.now();// create id for new todo 
    todos.push(newTodo)
    res.status(201).json({
        message:'Todo created successfully',
        newTodo
    })
})


// api for delete todo
// http://localhost:${port}/todos/:id
// method: DELETE
app.delete('/todos/:id',(req, res)=>{
    const {id} = req.params;
    const deleteById = Number(id) // change data type string to number
    const deleteTodoIndex = todos.findIndex(todo => todo.id === deleteById)// find todo index we want to delete
    if(deleteTodoIndex === -1){
        return res.status(404).json({
            message:`Todo is not found with id ${deleteById}`
        })
    }
    const [deleteItem] = todos.splice(deleteTodoIndex,1);// delete todo in original array
    res.status(200).json({
        message:'Todo deleted successfully',
        deleteItem
    })
})


// api for update todo
// http://localhost:${port}/todos/:id
// method: PATCH
app.patch('/todos/:id',(req, res)=>{
    const {id} = req.params
    const todoUpdateId = Number(id)
    const updates = req.body
    const todoUpdateIndex = todos.findIndex(todo => todo.id === todoUpdateId);
    if(todoUpdateIndex === -1){
        return res.status(404).json({
            message:'Todo is not found'
        })
    }
    todos[todoUpdateIndex] = {...todos[todoUpdateIndex],...updates}; //array update
    res.status(200).json({
        message:'Todo Updated successfully',
        updatedTodos:todos[todoUpdateIndex]
    })
})

// server listen 
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})