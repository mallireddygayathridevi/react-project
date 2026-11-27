import {BrowserRouter,Routes,Route} from "react-router-dom";
import Loginpage from "./pages/loginpage";
import Register from "./pages/register";
import Home from "./pages/homepage";
function App(){
  return(
  <BrowserRouter>
  <Routes>
  <Route path="/"  element={<Loginpage />} />
  <Route path="/register" element={<Register />} />
  <Route path="/Home" element={<Home />} />
 </Routes>
  </BrowserRouter>
  );
}
export default App;