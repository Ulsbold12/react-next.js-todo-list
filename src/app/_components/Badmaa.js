"use client";

import { useState } from "react";

export const Badmaa = () => {
  return (
    <div className="flex flex-col justify-center items-center">
      <h1>Tic Tac Toe</h1>
      <div className="grid grid-cols-3 gap-3">
        <button className="w-24 h-24 bg-white text-4xl font-bold rounded-xl shadow-md border border-gray-300 hover:bg-gray-100 transition"></button>
      </div>
    </div>
  );
};
