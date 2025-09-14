import logo from './logo.svg';
import './App.css';
import {useState} from "react"
import { Header } from './components/Header/header';
import Homepage from './components/Homepage/homepage';
import { Signup } from './components/Signup/signup';
import {BrowserRouter,Routes,Route} from "react-router-dom"
import { Signin } from './components/signin/signin';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { ProjectAssign } from './components/projectassign/projectassign';
import { Userpage } from './components/userpage/user-page';
import { ProtectedRoute } from './components/adminprotecetedroute/protectedroute';
import { MemberProtectedRoute } from './components/memberprotectedroute/memberprotecetedroute';
import { UpdateProject } from './components/updateproject/updateproject';

function App() {
  const [payLoadDetails,setPayLoadDetails]=useState(null)
  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path="/" element={<Homepage/>}/>
      <Route path="/admin/dashboard" element={ <ProtectedRoute><AdminDashboard/></ProtectedRoute>}/>

      <Route path="/sign/up" element={<Signup/>}/>
      <Route path="/sign/in" element={<Signin payLoadDetails={payLoadDetails} setPayLoadDetails={setPayLoadDetails}/>}/>
      <Route path="/assign/project" element={<ProtectedRoute> <ProjectAssign/></ProtectedRoute>}/>
      <Route path="/user/page" element={<MemberProtectedRoute><Userpage/></MemberProtectedRoute>}/>
      <Route path="/update/project/:id" element={<ProtectedRoute><UpdateProject/></ProtectedRoute>}/>
    </Routes>
    </BrowserRouter>
    </>
  );
}

export default App;
