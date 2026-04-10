import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, useParams } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './Components/Root/Root.jsx';
import Home from './Components/Home/Home.jsx';
import Mobiles from './Components/Mobiles/Mobiles.jsx';
import Laptops from './Components/Laptops/Laptops.jsx';
import Users from './Components/Users/Users.jsx';
import Users2 from './Components/Users2/Users2.jsx';
import UserDetails from './Components/UserDetails/UserDetails.jsx';
import Posts from './Components/Header/Posts/Posts.jsx';
import PostDetails from './Components/PostDetail/PostDetails.jsx';


const usersPromise = fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json());



const router = createBrowserRouter([
 {
    path: "/",
    element: <Root />, // এখানে element ব্যবহার করুন
    children: [
      {
        index: true, 
        element: <Home /> // element: <Home /> হবে
      },
      {
        path: 'mobiles', 
        element: <Mobiles /> // element: <Mobiles /> হবে
      },
      {
        path: 'laptops', 
        element: <Laptops /> 
      },
      {
        path: 'users', 
        loader: () => fetch('https://jsonplaceholder.typicode.com/users'),
        element: <Users />
      },
      {
        path: 'users2', 
        element: <Suspense fallback = {<span>Loading....</span>}>
          <Users2 usersPromise = {usersPromise} />
        </Suspense>

      },
      {
        path: 'users/:userId',
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/users/${params.userId}`),
        element: <UserDetails />
      },
      {
        path: 'posts',
        loader: () => fetch('https://jsonplaceholder.typicode.com/posts'),
        element: <Posts />
      },
      {
        path: 'post/:postId',
        loader: ({params}) => fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
        element: <PostDetails />
      }
    ],
  },
  {
    path: 'about',
    element: <div>About me here</div>
  },
  {
    path: 'blogs',
    element: <div>All my blogs are here</div>
  },
  {
    path: 'app',
    Component: App
  },
  {
    path: '/app2',
    // element: <App />
    Component: App
  }
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
