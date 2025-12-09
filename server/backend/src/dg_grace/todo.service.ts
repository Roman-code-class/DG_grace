import { id } from 'ci-info';
import { ChangeTodo } from './dto/change.dg.tdo';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Todo } from './models/todo.module';
import { CreateTodo } from './dto/create.dg.dto';

@Injectable()
export class TodoService {
  constructor(
    @InjectModel(Todo)
    private dgModel: typeof Todo,
  ) {}

  async findAll(): Promise<Todo[]> {
    return this.dgModel.findAll();
  }

  async findOne(id: string): Promise<Todo> {
    // return this.dgModel.findOne({
    //   where: {
    //     id,
    //   },
    // });
    const todo = await this.dgModel.findOne({
      where: { id },
    });

    if (!todo) {
      throw new NotFoundException(`Todo with id ${id} not found`);
    }

    return todo;
  }

  create(createTodo: CreateTodo): Promise<Todo> {
    const dg = new Todo();

    dg.title = createTodo.title;
    dg.done = createTodo.done;

    return dg.save();
  }

  update(
    id: string,
    changeTodo: ChangeTodo,
  ): Promise<[affectedCount: number, affectedRows: Todo[]]> {
    return this.dgModel.update(
      { ...changeTodo },
      {
        where: {
          id,
        },
        returning: true,
      },
    );
  }

  // async remove(id: string): Promise<void> {
  //   const dg = await this.findOne(id);
  //   await dg.destroy();
  // }

  async remove(id: string): Promise<void> {
    const todo = await this.findOne(id);
    await todo.destroy();
  }
}
