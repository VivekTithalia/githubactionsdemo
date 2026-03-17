type countprops = {
  count: number;
};

const ChildP = ({ count }: countprops) => {
  return <div>value of count in child component {count}</div>;
};

export default ChildP;
