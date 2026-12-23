/** #sparkChart — bars built from sparkData by the old script. Static, so no client JS needed. */
const sparkData = [18, 24, 31, 38, 42, 55, 67, 84];

export default function Sparkline() {
  const maxS = Math.max(...sparkData);
  return (
    <div className="spark" id="sparkChart">
      {sparkData.map((v, i) => (
        <div
          key={i}
          className={"sp-bar" + (i === sparkData.length - 1 ? " active" : "")}
          style={{ height: (v / maxS) * 100 + "%" }}
          title={v + " reads"}
        ></div>
      ))}
    </div>
  );
}
