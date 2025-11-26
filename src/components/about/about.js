import { react } from "react";
import profileImg from "../../assets/IMG_20220822_170732_815.jpg";
import "./about.css";

const about = () => {
  return (
    <div
      id="about"
      className="my-4 py-4 container-fluid col-lg-8 mx-auto fade-in about"
    >
      <div className="my-2 py-2 about-title">
        <h2 className="about-head">About me /</h2>
      </div>
      <div className="about-content d-flex flex-row">
        <div className="m-4 p-2 about-left">
          <p className="lead about-description">
            Currently working at <a href="logicmonitor.com">LogicMonitor</a> as
            DevOps Engineer. I have a strong experience with managing cloud
            infrastructure, system design, automation, backend development and
            building CICD pipelines. <br></br> Having 5+ years of experience, I
            have worked on building scalable and reliable infrastructure,
            resilient microservices, useful automations and cloud migrations as
            well.
            <br></br> If you’re ever on a lookout for someone with hands-on experience on AWS
            | Kubernetes | Terraform | CI/CD | Golang | DevSecOps |
            Observability | SRE, let’s connect!
          </p>
        </div>
        <div className="m-2 p-2 d-none d-sm-block about-right">
          <img
            src={profileImg}
            className="profile-image rounded float-right"
            alt="ganeshanarse"
          ></img>
        </div>
      </div>
    </div>
  );
};

export default about;
