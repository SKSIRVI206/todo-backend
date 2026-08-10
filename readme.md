
# To-Do List Api Endpoints

## Api endpoint overview
| Functionality | HTTP Method | Endpoint | Description |
| :--- | :--- | :--- | :--- |
| **Get All Todo** | `GET` | `/todos` | Get all todos |
| **Add Todo** | `POST` | `/todos` | Create a new todo |
| **Delete Todo** | `DELETE` | `/todos/:id` | Remove a todo |
| **Update Todo** | `PATCH` | `/todos/:id` | Edit todo |


##  Api Explanation

### 1. Get All Todo
* **Endpoint:** `/todos`
* **Method:** `GET`
* **Request URL**
```http
GET http://localhost:3000/todos
```
* **Response(200 OK) :** give complete todos 

  ```json
    [ 
        {
            "id": 1,
            "title": "Learn Html",
            "completed": false
        },
        {
            "id": 2,
            "title": "learn Css",
            "completed": false
        },
        {
            "id": 3,
            "title": "Learn Javascript",
            "completed": true
        }
    ]
  
### 2. Add Todo
* **Endpoint** `/todos`
* **Method** `POST`
* **Request URL**
```http
POST http://localhost:3000/todos
```
* **Request Body**  
```json
    {
        "title":"Learn React",
        "completed":false
    }
```
* **Response(201 OK):-**  id is generate auto with *Date.now()*
```json
{
    "message": "Todo created successfully",
    "newTodo": {
        "title": "Learn React",
        "completed": false,
        "id": 1786355459920
    }
}
```

### 3. Delete Todo
* **Endpoint** `/todos/:id`
* **Method** `DELETE`
* **Request URL :**
```http
GET http://localhost:3000/todos/2
```
In Request Url **id** is string formate it convert in number and find index related this id then delete this using **splice()**
* **Response(200 OK)** 
```json
{
    "message": "Todo deleted successfully",
    "deleteItem": {
        "id": 2,
        "title": "learn Css",
        "completed": false
    }
}
```

### 4. Update Todo
* **Endpoint** `/todos/:id`
* **Method** `PATCH`
* **Request URL**
```http
PATCH http://localhost:3000/todos/1
```
* **Request Body**
```json
{
    "title":"Learn Express",
    "completed":false
}
```
* **Response(200 OK)** 
```json
{
    "message": "Todo Updated successfully",
    "updatedTodos": {
        "id": 1,
        "title": "Learn Express",
        "completed": false
    }
}
```
