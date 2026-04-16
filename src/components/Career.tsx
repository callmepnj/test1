import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>AI Engineer</h4>
                <h5>Enersave Systems</h5>
              </div>
              <h3>2024–26</h3>
            </div>
            <p>
              Built end-to-end ML pipelines for predictive maintenance and forecasting. Developed YOLOv8-based defect detection system integrating thermal + RGB data fusion, reducing inspection workload by 70%. Built LSTM time-series models for energy consumption prediction. Processed 400K+ sensor readings daily using PySpark & BigQuery with FastAPI inference APIs achieving &lt;120ms latency. Deployed models using Docker.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech Computer Science & Business Systems</h4>
                <h5>Bharati Vidyapeeth College of Engineering</h5>
              </div>
              <h3>2020–24</h3>
            </div>
            <p>
              Graduated with 79% score. Focused on building ML and AI solutions with practical implementations in computer vision and data engineering.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
