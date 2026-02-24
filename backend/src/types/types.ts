// Todo object schema
export interface ITodo {
  _id?: string;
  desc: string;
  isCompleted: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

//During creation of new todo we only need this 
export interface ICreateTodo {
  desc: string;
}

export type IUpdatedTodo = Partial<ICreateTodo> & { isCompleted: boolean };


// Api response object
export interface IApiResponse<T> {
  success: boolean;
  data?: T;
  message: string;
  error? : string;
}
