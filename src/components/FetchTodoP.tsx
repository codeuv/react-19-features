import React, { Suspense, use } from "react";

const fetchData = () => {
  return fetch("https://jsonplaceholder.typicode.com/todos/1").then((res) => {
    if (!res.ok) throw new Error("Network error");
    return res.json();
  });
};

const todoPromise = fetchData();

const TodoContent = () => {
  const data = use(todoPromise);
  return <h2>{data.title}</h2>;
};

const FetchTodoP = () => {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <TodoContent />
    </Suspense>
  );
};

export default FetchTodoP;
