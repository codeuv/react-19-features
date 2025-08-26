import React, { useEffect, useState } from "react";
interface Todo {
  title: string;
}
const FetchTodo = () => {
  const [todo, setTodo] = useState<Todo | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
        if (!res.ok) {
          throw new Error("Network response was not ok");
        }

        const data: Todo = await res.json();
        setTodo(data);
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  },[]);

if(loading) return 'loading';
  return <div>
    <h1>{todo?.title}</h1>
  </div>;
};

export default FetchTodo;
