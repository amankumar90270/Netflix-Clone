import { Route, Routes } from 'react-router'
import Navbar from './components/Navbar'
import Homepage from './pages/Homepage'
import Moviepage from './pages/Moviepage';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import {Toaster} from "react-hot-toast";
import { useAuthStore } from './store/authStore';
import { useEffect } from 'react';
import AIrecommendations from './pages/AIRecommendations';

const App = () => {

  const {fetchUser, fetchingUser} = useAuthStore();

  useEffect(() => {
    fetchUser()
  }, [fetchUser])

  if (fetchingUser){
    return <div className='flex justify-center items-center h-screen'> 
    <p className='text-[#e50914] text-3xl font-bold'>Loading......</p>  
    </div>
    
  }

  return (
    <div>
      <Toaster/>
      <Navbar />
      {/* <Homepage/> */}
      <Routes>
        <Route path = {"/"} element = {<Homepage/>}/>
        <Route path = {"/movie/:id"} element = {<Moviepage/>}/>
        <Route path = {"/Signin"} element={<SignIn/>}/>
        <Route path = {"/Signup"} element={<SignUp/>}/>
        <Route path = {"/ai-recommendation"} element={<AIrecommendations/>}/>
      </Routes>
    </div>
  );
};

export default App
