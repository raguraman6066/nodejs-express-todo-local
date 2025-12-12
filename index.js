const express = require("express");
const app = express(); //created express server
const todoArr = [
  {
    id: 1,
    task: "create all apis for project1",
    tags: ["javascript", "html"],
    status: "todo",
  },
  {
    id: 2,
    task: "create all apis for project2",
    tags: ["css", "html"],
    status: "doing",
  },
  {
    id: 3,
    task: "create all apis for project3",
    tags: ["react"],
    status: "done",
  },
];
app.use(express.json());
app.get("/", (req, res) => {
  res.send("TaskTrek Project");
});

app.get("/todos", (req, res) => {
  res.json(todoArr);
});

//route parameter - must required
/**
 * {
"id": "1",
"status": "done"
} need to pass all path parameter once we defined.
 */
app.get("/todos/:id", (req, res) => {
  //return single todo
  const todoId = parseInt(req.params.id); //return only string
  //return all matching obj in array
  //  todoArr.filter((todo) => todo.id == id);
  //filter only return first match element
  const todo = todoArr.filter((todo) => todo.id === todoId);

  res.json(todo);
});
// query parameter - additional - no error if not provide when call routes
// no need separate route use inside path parameter
// app.get("/todo", (req, res) => {
//   res.send(req.query);
// });

//post
app.post("/todos", (req, res) => {
  const todo = req.body;
  if (!todo.task) {
    return res.status(400).json({ message: "task is required" });
  }
  if (!todo.tags) {
    return res.status(400).json({ message: "tags is required" });
  }
  if (!todo.status) {
    return res.status(400).json({ message: "status is required" });
  }
  console.log(todo);
  //express dont know how to convert json and show it, not work with it
  //we need middle ware app.use(express.json())
  const newTodo = {
    //get last element and id then increase 1
    id: todoArr[todoArr.length - 1].id + 1,
    // id: todoArr.length ,
    task: todo.task,
    tags: todo.tags,
    status: todo.status,
  };
  todoArr.push(newTodo);
  res.status(201).json(newTodo);
});

//update put
app.put("/todos/:id", (req, res) => {
  const todoBody = req.body;
  const { task, tags, status } = todoBody;
  const todoId = parseInt(req.params.id);
  const todoIdNew = todoArr.findIndex((todo) => (todo.id = todoId));
  if (todoIdNew === -1) {
    return res.status(404).json({ message: "todo not found" });
  } else {
    if (task) {
      todoArr[todoIdNew].task = task;
    }
    if (tags) {
      todoArr[todoIdNew].tags = tags;
    }
    if (status) {
      todoArr[todoIdNew].status = status;
    }
    res.json(todoArr[todoIdNew]);
  }
});
//delete
app.delete("/todos/:id", (req, res) => {
  //weather update or delete check index is available or not..findIndex method
  const id = parseInt(req.params.id);
  const todoIndex = todoArr.findIndex((todo) => todo.id === id);
  if (todoIndex === -1) {
    res.status(404).json({ message: "todo not found" });
  }

  todoArr.splice(todoIndex, 1);
  res.json({ message: "todo deleted successfully" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`server started listing on ${PORT}`);
});
