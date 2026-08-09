import React from "react";

const Card = ({
  title,
  value,
  icon,
  color = "bg-blue-600",
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 flex justify-between items-center">

      <div>

        <h3 className="text-gray-500 text-sm font-medium">
          {title}
        </h3>

        <h2 className="text-3xl font-bold mt-2 text-slate-800">
          {value}
        </h2>

      </div>

      <div
        className={`${color} w-16 h-16 rounded-2xl flex justify-center items-center text-white text-3xl`}
      >
        {icon}
      </div>

    </div>
  );
};

export default Card;