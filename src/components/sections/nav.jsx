import Mobile from "../../assets/mobile-icon.svg";

const nav = () => {

    return (
      <>
        <section>
          <div className="nav-container">
            <div className="section">logo section</div>
            <div className="section nav-links">
              <div>About</div>
              <div>Showcase</div>
              <div>Pricing</div>
            </div>
            <div className="section">
              <img className="phone" src={Mobile} alt="" />
            </div>
          </div>
        </section>
      </>
    );
}
export default nav;