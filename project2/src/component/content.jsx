import { MdMessage } from "react-icons/md";
import { MdAddCall } from "react-icons/md";
function Content() {
  return (
    <main className="align">
      <div className="hero1">
        <div className="Button">
        <button className="btn1"><MdMessage /> Via Support chat</button>
        <button className="btn2"><MdAddCall /> Via Call</button>
        </div>
        <div className="container">
          <MdMessage />
          <input type="email" placeholder="Via email form" />
        </div>
        <form className="form">
        <label>Name</label>
        <input type="text" placeholder="Name" />
        <label>Email</label>
        <input type="text" placeholder="Email" />
        <label>Text</label>
        <textarea name="Enter your message here" row="8"/>
        <button>Submit</button>
        </form>
        
      </div>
      <div className="Image">
        <img src="/public/247.png" alt="Logo" />
      </div>
    </main>

  )
}

export default Content;
