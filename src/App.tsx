import "./App.css";
import Header from "./component/layout/Header";
import SideBar from "./component/layout/SideMenu";

function App() {
  return <div>
    <Header></Header>
     <div className="flex">
      <SideBar/>
     </div>
    
    </div>;
}

export default App;
