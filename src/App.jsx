import {BrowserRouter,Routes,Route} from "react-royer-dom";
import Loginpage from "./pages/loginpage";
function App(){
  return(
  <BrowserRouter>
  <Routes>
  <Route path="/"  element={<Loginpage />} />
  </Routes>
  </BrowserRouter>
  );
}
export default App;