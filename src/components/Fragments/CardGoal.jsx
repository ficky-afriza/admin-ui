import React from "react";
import Card from "../Elements/Card";
import { goals } from "../../latihan/pages/data";

function CardGoal() {
  const progress = Math.min(
    Math.round((goals.presentAmount / goals.targetAmount) * 100),
    100
  );

  return (
    <Card
      title="Goals"
      desc={
        <div className="flex h-full flex-col justify-center gap-4">
          <div className="flex justify-between">
            <span>Saving for a goal</span>
            <span className="font-bold">{progress}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-gray-06">
            <div
              className="h-full rounded-full bg-primary"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-gray-02">
            <span>${goals.presentAmount.toLocaleString()}</span>
            <span>Target: ${goals.targetAmount.toLocaleString()}</span>
          </div>
        </div>
      }
    />
  );
}

export default CardGoal;
