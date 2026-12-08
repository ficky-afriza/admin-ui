import React from "react";
import Card from "../Elements/Card";

function CardStatistics({ data = [] }) {
  const maxAmount = Math.max(
    ...data.flatMap((item) => [item.amountThisWeek, item.amountLastWeek]),
    1
  );

  return (
    <Card
      title="Statistics"
      desc={
        <div className="flex h-full items-end justify-around gap-3 pt-4">
          {data.map((item) => (
            <div key={item.id} className="flex h-full flex-1 items-end justify-center gap-1">
              <div
                className="w-3 rounded-t bg-primary"
                style={{ height: `${(item.amountThisWeek / maxAmount) * 100}%` }}
                title={`This week: ${item.amountThisWeek}`}
              />
              <div
                className="w-3 rounded-t bg-gray-03"
                style={{ height: `${(item.amountLastWeek / maxAmount) * 100}%` }}
                title={`Last week: ${item.amountLastWeek}`}
              />
              <span className="absolute mt-6 text-xs text-gray-02">{item.date}</span>
            </div>
          ))}
        </div>
      }
    />
  );
}

export default CardStatistics;
