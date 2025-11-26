import "./hero.css";
import Typewriter from "typewriter-effect";

function hero(params) {
  return (
    <div
      id="hero"
      class="px-2 py-2 my-2 text-center hero fade-in-section is-visible container"
    >
      <div class="mb-4">
        <Typewriter
          className="typewriter-text"
          options={{
            strings: [
              "Hello, I'm Ganesh Anarse :) ",
              "I'm a Cloud & DevOps Engineer </>",
              "Welcome to my Portfolio!",
            ],
            autoStart: true,
            loop: true,
            deleteSpeed: 60,
            typeSpeed: 80,
            cursor: "_",
          }}
        ></Typewriter>
      </div>
      <div class="col-lg-8 mx-auto">
        <p class="lead mx-2 my-2 px-2 py-2 hero-description">
          Focused on bringing order to complex systems and building reliable
          infrastructure on AWS with tools like Terraform and Git. I focus on
          backend development, automation, and keeping deployments and
          monitoring running smoothly. (well… most of the time). And yes… I
          somehow picked up front-end skills too — still surprising, even to me.
        </p>
        <div class="px-3 py-3 mx-2 my-2 d-grid gap-2 d-sm-flex justify-content-sm-center">
          <a href="mailto:ganeshanarse99@gmail.com" className="intro-contact">
            <i class="bi bi-envelope-fill"> Say Hello! </i>
          </a>
        </div>
      </div>
    </div>
  );
}

export default hero;
