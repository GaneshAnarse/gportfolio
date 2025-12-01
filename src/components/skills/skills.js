import { useState, useEffect } from "react";
import "./skills.css";

function Skills() {
  const skills = [
    {
      category: "Languages & Tools",
      items: "Golang, Python, BASH, Java, SQL, Makefiles, Git"
    },
    {
      category: "Cloud Platforms",
      items: "AWS (primary), GCP, Oracle Cloud, Azure",
    },
    {
      category: "Infrastructure & Automation",
      items: "Kubernetes, Terraform, Helm, Docker, Ansible, Puppet, Linkerd",
    },
    {
      category: "CI/CD & DevOps",
      items: "Jenkins, ArgoCD, Bamboo, GitHub Actions, CircleCI",
    },
    {
      category: "Monitoring & Reliability",
      items:
        "Prometheus, Grafana, custom scripts, Kubernetes-native observability tools",
    },
    {
      category: "Other Technologies",
      items: "NGINX, load balancers, caching/queue systems, Jira, Confluence",
    },
  ];

  return (
    <section id="skills" className="skills-section container py-5 col-lg-8">
      <h2 className="section-header">My skills /</h2>
      <div className="table-responsive">
        <table className="table skills-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Skills</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((row) => (
              <tr key={row.category}>
                <td className="">{row.category}</td>
                <td>{
                  row.items.split(", ").map((item, index) => (
                    <span key={index} className="skill-item">
                      {item}
                      {index < row.items.split(", ").length - 1 && ", "}
                    </span>
                  ))
                  }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default Skills;
