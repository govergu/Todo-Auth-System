const Todo = require("../model/todo.model");

exports.getTodos = async (req, res) => {
  try {
    const id = req.user._id;
    const todos = await Todo.find({ user: id });
    res.status(200).json(todos);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.createTodo = async (req, res) => {
  try {
    const { title, description, priority } = req.body;

    const newTodo = await Todo.create({
      title,
      description,
      priority,
      user: req.user._id,
    });
    res.status(200).json(newTodo);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.updateTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, priority, completed } = req.body;

    const todo = await Todo.findById(id);

    if (!todo) return res.status(400).json({ message: "Todo Not Found" });

    if (todo.user.toString() !== req.user._id.toString())
      return res.status(400).json({ message: "Unauthorized for Deleting" });

    if (!title) return res.status(400).json({ message: "Title is required" });
    todo.title = title;
    if (typeof completed === "boolean") todo.completed = completed;
    if (description) todo.description = description;

    if (priority) todo.priority = priority;

    const updatedTodo = await todo.save();

    res
      .status(200)
      .json({ message: "Updated Successfully", todo: updatedTodo });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;

    const todo = await Todo.findById(id);

    if (!todo) return res.status(400).json({ message: "Todo Not Found" });

    if (todo.user.toString() !== req.user._id.toString())
      return res.status(400).json({ message: "Unauthorized for Deleting" });

    await todo.deleteOne();

    res.json({ message: "Todo deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
