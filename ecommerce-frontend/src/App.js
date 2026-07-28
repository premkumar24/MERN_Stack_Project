import { useContext, useEffect } from 'react';
import './App.css';
//import AppRouter from './router';
import Navbar from './Pages/Navbar';
import { setUpInterceptor } from './axios';
import { NotificationContext } from './context/notificationContext';
import { useNavigate } from 'react-router-dom';


function App() {

  /*const navigate = useNavigate();
  const { addNotification } = useContext(NotificationContext);
  useEffect(() => {
    setUpInterceptor(navigate,addNotification)
  }, [])*/

  return (
    <div>
      <Navbar />
      {/* <AppRouter /> */}
    </div>
  )


}


export default App;
