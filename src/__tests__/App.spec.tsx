import {screen, waitFor} from "@testing-library/react"
import App from "../App";
import { render } from "./test-utils";
import { Todo } from "../domain/todo";


// jest.mock("../lib/todos", () => ({
//   GetAllTodos: jest.fn().mockResolvedValue([]),
// }));

// Supabaseへのリクエストをモック（実際のAPIを呼ばせない）
const mockGetAllTodos = jest.fn().mockResolvedValue([
  new Todo("1","title1",false, "2025-01-01"),
  new Todo("2","title2",false, "2025-01-02"),
  new Todo("3","title3",false, "2025-01-03"),
  new Todo("4","title4",false, "2025-01-04"),
]);

jest.mock("../lib/todos", () => {
  return {
    GetAllTodos: () => mockGetAllTodos(),
  };
});


describe("App", () => {
  test("タイトルがあること", async () => {
    render(<App />);
    await waitFor(() => screen.getByTestId("table"))
    const title = screen.getByTestId("title");

    expect(title).toBeInTheDocument();
  });

  test("TODOが4つ表示されること", async() => {
    render(<App />);
    await waitFor(() => screen.getByTestId("table"));
    const todos = screen.getByTestId("table").querySelectorAll("tbody tr");

    expect(todos.length).toBe(4);
  })
});