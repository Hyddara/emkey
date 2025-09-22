export default function AboutUs() {
  return (
    <>
      <div className="container">
        <div className="sectionTitle d-flex flex-row text-light">
          <h3>01.</h3>
          <h4>About Me</h4>
        </div>

        <div className="row justify-content-center align-items-center text-light">
          <div className="col-lg-8 mt-4">
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit. Doloribus
              odio quibusdam vero sequi sint, nisi eveniet autem hic dolorum
              blanditiis non dolorem sed corporis!
            </p>
            <p>
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
            </p>

            <div className="d-flex flex-row gap-4">
              <i className="bi bi-window"></i>
              <h5>React Js</h5>
            </div>
            <div className="d-flex flex-row gap-4">
              <i className="bi bi-window"></i>
              <h5>Next Js</h5>
            </div>
            <div className="d-flex flex-row gap-4">
              <i className="bi bi-window"></i>
              <h5>Bootstrap</h5>
            </div>
            <div className="d-flex flex-row gap-4">
              <i className="bi bi-window"></i>
              <h5>MongoDB</h5>
            </div>
            <div className="d-flex flex-row gap-4">
              <i className="bi bi-window"></i>
              <h5>MySql</h5>
            </div>
            <div className="d-flex flex-row gap-4">
              <i className="bi bi-window"></i>
              <h5>JavaScript</h5>
            </div>
          </div>

          <div className="col-lg-4">
            <img
              src="/about.jpg"
              alt="About Me"
              className="img-fluid rounded"
            />
          </div>
        </div>
      </div>
    </>
  );
}
