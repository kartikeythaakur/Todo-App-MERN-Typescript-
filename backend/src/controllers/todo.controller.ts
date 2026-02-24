import { Request, Response } from "express";
import Todo from "../models/todo.model";
import { ITodoDocumnet } from "../models/todo.model";
import { ICreateTodo, IApiResponse, IUpdatedTodo } from "../types/types";

//Add New Todo
export const addTodo = async (req: Request, res: Response): Promise<void> => {
  try {
    const { desc }: ICreateTodo = req.body;

    if (!desc) {
      const response: IApiResponse<null> = {
        success: false,
        message: "description is required",
      };
      res.status(400).json(response);
      return;
    }

    const newTodo: ITodoDocumnet = await Todo.create({ desc });

    const response: IApiResponse<ITodoDocumnet> = {
      success: true,
      message: "Todo created successfully",
      data: newTodo,
    };

    console.log("New Todo added:" + response.data);

    res.status(201).json(response);
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Todo create nahi hua";
    res
      .status(500)
      .json({ success: false, message: "Error", error: errorMessage });
  }
};

//Get All Todos
export const getTodos = async (req: Request, res: Response): Promise<void> => {
  try {
    const todos: ITodoDocumnet[] = await Todo.find().sort({ createdAt: -1 });
    const response: IApiResponse<ITodoDocumnet[]> = {
      success: true,
      data: todos,
      message: "All Todos Fetched",
    };

    res.status(200).json(response);
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Server Error";
    const response: IApiResponse<null> = {
      success: false,
      message: "Server Error",
      error: errorMessage,
    };

    res.status(500).json(response);
  }
};

//Update Todo
export const updateTodo = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = req.params;
    const updatedData: IUpdatedTodo = req.body;

    const updateTodo: ITodoDocumnet | null = await Todo.findByIdAndUpdate(
      id,
      updatedData,
      { new: true, runValidators: true },
    );
    if (!updateTodo) {
      const response: IApiResponse<null> = {
        success: false,
        message: "Todo not found",
      };
      res.status(404).json(response);
      return;
    }

    const response: IApiResponse<ITodoDocumnet> = {
      success: true,
      message: "Todo updated successfully",
      data: updateTodo,
    };
    res.status(200).json(response);
    return;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Server Error";
    const response: IApiResponse<null> = {
      success: false,
      message: "Todo not found",
      error: errorMessage,
    };
    res.status(404).json(response);
  }
};

//Delete Todo
export const deleteTodo = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = req.params;
    const deletedTodo: ITodoDocumnet | null = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
      const response: IApiResponse<null> = {
        success: false,
        message: "Todo not found",
      };
      res.status(404).json(response);
      return;
    }

    const response: IApiResponse<ITodoDocumnet> = {
      success: true,
      data: deletedTodo,
      message: "Todo deleted successfully",
    };

    res.status(200).json(response);
    return;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Server Error";
    const response: IApiResponse<null> = {
      success: false,
      message: "Server Error",
      error: errorMessage,
    };
    res.status(500).json(response);
  }
};
