import AtomCard from "../atoms/AtomCard";

const PageDashboard = () => {
  return (
    <div className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-12 sm:grid-rows-3">
      <AtomCard className="min-h-24 bg-white sm:col-span-4 sm:row-span-2">
        Dashboard 1
      </AtomCard>
      <AtomCard className="min-h-24 bg-white sm:col-span-4">
        Dashboard 2
      </AtomCard>
      <AtomCard className="min-h-24 bg-white sm:col-span-4">
        Dashboard 3
      </AtomCard>
      <AtomCard className="min-h-24 bg-white sm:col-span-8">
        Dashboard 4
      </AtomCard>
    </div>
  );
};

export default PageDashboard;
