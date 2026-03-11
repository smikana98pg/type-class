export class Todo {
  id: string;
  title: string;
  done: boolean;
  created_at: string;

  constructor(id: string, title: string, done: boolean, created_at: string) {
    this.id = id;
    this.title = title;
    this.done = done;
    this.created_at = created_at;
  }

  public static newTodo(id:string, title:string, done:boolean, created_at:string):Todo {
    return new Todo(
      id,
      title,
      done,
      formatDate(created_at)
    )
  }
}

function formatDate(dateString: string):string {
 return new Date(dateString).toLocaleDateString("ja-JP")
}
