"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { nanoid } from "nanoid";
import { Input } from "@/components/ui/input";
import React, { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";

const tabs = ["All", "Completed", "Incomplete"];

export const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [value, setValue] = useState("");
  const [selectedButton, setSelectedButton] = useState("All");

  const handleDelete = (id) => {
    setTodos(todos.filter((item) => item.id !== id));
  };

  const handleClearCompleted = () => {
    setTodos(todos.filter((item) => !item.isDone));
  };

  const completedCount = todos.filter((t) => t.isDone).length;
  const totalCount = todos.length;

  return (
    <div
      className="w-screen h-screen flex justify-center items-center "
      style={{
        backgroundImage: "url(/9.jpg)",
        backgroundSize: "cover",
      }}>
      <Card className="w-[377px] bg-white">
        <CardHeader>
          <h1 className="text-center text-xl">To-Do list</h1>
          <div className="flex gap-2 items-center">
            <Input
              type="text"
              placeholder="ymaa hurdan bichildee"
              className="w-[280px] h-[40px] border border-black rounded-2xl"
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
              }}
            />
            <button
              onClick={() => {
                if (!value || value.trim() === "") return;
                setTodos([
                  ...todos,
                  {
                    id: nanoid(),
                    isDone: false,
                    text: value,
                  },
                ]);
                setValue("");
              }}
              className="w-[59px] h-[40px] text-white bg-blue-500 rounded-2xl">
              add
            </button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex">
            {tabs.map((tab) => (
              <button
                key={tab}
                variant="ghost"
                className="flex-1 h-[30px] rounded-2xl "
                style={{
                  backgroundColor:
                    tab === selectedButton ? "blue" : "transparent",
                }}
                onClick={() => {
                  setSelectedButton(tab);
                }}>
                {tab}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-4 mt-5">
            {todos
              .filter((item) => {
                if (selectedButton === "All") return true;
                if (selectedButton === "Completed") return item.isDone === true;
                return item.isDone === false;
              })
              .map((item) => (
                <Card key={item.id} className="flex flex-row items-center p-4">
                  <Checkbox
                    checked={item.isDone}
                    onClick={() => {
                      const newTodos = todos.map((todo) => {
                        if (todo.id !== item.id) return todo;
                        return {
                          isDone: !item.isDone,
                          text: item.text,
                          id: item.id,
                        };
                      });

                      setTodos(newTodos);
                    }}
                  />
                  <p className="flex-1">{item.text}</p>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className=" bg-red-300 text-red-700 rounded-2xl w-[67px] h-[30px] ">
                    Delete
                  </button>
                </Card>
              ))}
          </div>
          <div className="flex justify-between">
            <p className="text-sm text-gray-600">
              {completedCount} of {totalCount} tasks completed
            </p>
            <button
              onClick={handleClearCompleted}
              className="bg-white text-red-400">
              Clear Completed
            </button>
          </div>
        </CardContent>
        <div className="flex gap-2 justify-center">
          <h1>Powered by</h1>
          <h2 className="text-blue-400">Pinecone academy</h2>
        </div>
      </Card>
    </div>
  );
};
