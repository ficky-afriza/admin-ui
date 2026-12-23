import React from "react";
import PropTypes from "prop-types";
import Card from "../Elements/Card";
import CompositionExample from "../Elements/CompositionExample";
import Icon from "../Elements/icon";
import CircularProgress from '@mui/material/CircularProgress';

function CardGoal({ data }) {
  const goalData = data ?? {};
  const targetAmount = Number(
    goalData.targetAmount ?? goalData.target_amount
  ) || 0;
  const presentAmount = Number(
    goalData.presentAmount ?? goalData.present_amount
  ) || 0;
  const chartValue =
    targetAmount > 0
      ? Math.min((presentAmount / targetAmount) * 100, 100)
      : 0;

  const chartData = (
    <div className="p-2">
      <div className="flex items-center justify-between">
        <div className="flex">
          <span className="me-4 text-2xl font-bold">
            ${targetAmount}
          </span>
          <div className="box-border rounded-md bg-gray-05 p-2 text-gray-01">
            <Icon.Edit size={16} />
          </div>
        </div>
        <div>Nov, 2023</div>
      </div>
      <div className="my-4 border-b-2 border-gray-05" />
      <div className="flex justify-between">
        <div>
          <div className="mb-10 mt-3 flex text-gray-01">
            <Icon.Award />
            <div className="ms-2">
              <div>Target Achieved</div>
              <div className="text-xl font-bold text-black">
                ${presentAmount}
              </div>
            </div>
          </div>
          <div className="flex text-gray-01">
            <Icon.Target />
            <div className="ms-2">
              <div>This Month Target</div>
              <div className="text-xl font-bold text-black">
                ${targetAmount}
              </div>
            </div>
          </div>
        </div>
        <div className="ms-4 text-center">
          <CompositionExample data={chartValue} />
          <div className="flex justify-between">
            <span className="text-gray-03">$0</span>
            <span className="text-2xl font-bold">
              {Math.floor(presentAmount / 1000)}K
            </span>
            <span className="text-gray-03">
              ${Math.floor(targetAmount / 1000)}K
            </span>
          </div>
          <div className="mt-2">Target vs Achievement</div>
        </div>
      </div>
    </div>
  );

  return (
    <React.Fragment>
      <Card
        title="Goals"
        desc={
          Object.keys(goalData).length === 0 ? (
            <div className="flex min-h-40 flex-col items-center justify-center text-primary">
              <CircularProgress color="inherit" size={50} enableTrackSlot />
              <span>Loading Data</span>
            </div>
          ) : (
            chartData
          )
        }
      />
    </React.Fragment>
  );
}

CardGoal.propTypes = {
  data: PropTypes.shape({
    targetAmount: PropTypes.number,
    presentAmount: PropTypes.number,
    target_amount: PropTypes.number,
    present_amount: PropTypes.number,
  }).isRequired,
};

export default CardGoal;