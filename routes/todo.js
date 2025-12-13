const express = require("express");
const router = express.Router();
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
router.get("/", (req, res) => {
  res.json(todoArr);
});

//route parameter - must required
/**
 * {
"id": "1",
"status": "done"
} need to pass all path parameter once we defined.
 */
router.get("/:id", (req, res) => {
  //return single todo
  const todoId = parseInt(req.params.id); //return only string
  //return all matching obj in array
  //  todoArr.filter((todo) => todo.id == id);
  //filter only return first match element
  const todo = todoArr.find((todo) => todo.id === todoId);

  res.json(todo);
});
// query parameter - additional - no error if not provide when call routes
// no need separate route use inside path parameter
// app.get("/todo", (req, res) => {
//   res.send(req.query);
// });

//post
router.post("/", (req, res) => {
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
router.put("/:id", (req, res) => {
  const todoBody = req.body;
  const { task, tags, status } = todoBody;
  const todoId = parseInt(req.params.id);
  //find index work like find the element first match with id..then return the element index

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
router.delete("/:id", (req, res) => {
  //weather update or delete check index is available or not..findIndex method
  const id = parseInt(req.params.id);
  const todoIndex = todoArr.findIndex((todo) => todo.id === id);
  //return the index or -1
  if (todoIndex === -1) {
    res.status(404).json({ message: "todo not found" });
  }

  todoArr.splice(todoIndex, 1);
  res.json({ message: "todo deleted successfully" });
});
module.exports = router;
