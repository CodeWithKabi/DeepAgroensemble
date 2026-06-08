import { recentDetections }
from "../data/detections";

export default function RecentDetections() {
  return (
    <>
      {recentDetections.map((item,index) => (

        <div
          key={index}
          className="recent-item"
        >
          <div className="recent-name">
            {item.image}
          </div>

          <div>
            {item.confidence}
          </div>

        </div>

      ))}
    </>
  );
}