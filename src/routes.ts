import Create from "./pages/Create"
import UserLoginPage from "./pages/UserLogin.page"
import UserRegistrationPage from "./pages/UserRegistration.page"
import requireGuest from "./middleware/requireGuest"
import requireUser from "./middleware/requireUser"
import OnBoard from "./pages/Onboard.page"
import hasPermission, { hasContextPermission } from "./middleware/hasPermission"
import { redirect, type RouteObject } from "react-router"
import RegisterRestaurant from "./features/restaurant/components/RegisterRestaurant"
import RegisterRestaurantAddress from "./features/restaurant/components/RegisterRestaurantAddress"
import fetchRestaurant from "./middleware/fetchrestaurant"
import { useRestaurantStore } from "./store/restaurantStore"
import RestaurantLicenseForm from "./features/restaurant/components/RestaurantLicenseForm"
import EmailVerify from "./pages/EmailVerify"
import ForeBidden from "./pages/Forebidden"
import Layout from "./features/restaurant/components/Dashboard/Layout"
import Employees from "./features/restaurant/components/Dashboard/Employees"
import RestaurantTiming from "./features/restaurant/components/RestaurantTime"
import CardForm from "./pages/CardForm.pages"
import FoodMenu from "./features/restaurant/components/FoodMenu"

const route:RouteObject[] = [
  {
    path: "/",
    children: [
      {
        path: 'forebidden',
        Component: ForeBidden
      },
      {
        path: 'testf',
        Component:RestaurantTiming
      },
      {
        loader: requireGuest,
        children: [
          {
            path: "login",
            Component: UserLoginPage,
          },
          {
            path: "register",
            Component: UserRegistrationPage,
          },
        ],
      },
      {
        loader: requireUser,
        children: [
          {
            path: "onboard",
            Component: OnBoard,
          },
          {
            path: "email/verify/:id/:token",
            Component: EmailVerify,
          },
        ],
      },
      {
        path: "dashboard/",
        middleware: [requireUser],
        children: [
          {
            path: "",
            Component: Layout,
          },
          {
            path: "create",
            Component: Create,
          },
        ],
      },
      {
        path: "restaurant/",
        middleware: [requireUser],
        children: [
          {
            path: "register/",
            loader: () => {
              if (!hasPermission(["restaurnat.create"])) {
                throw redirect("/forbidden")
              }
            },
            children: [
              {
                index: true,
                Component: RegisterRestaurant,
              },
            ],
          },
          {
            path: 'dashboard',
            Component: Layout,
            children: [
              {
                path: 'users',
                Component:Employees,
              },
              {
                path: 'menu',
                Component:FoodMenu
              }
            ]
          },
          {
            Component:CardForm,
            loader: async () => {
              if(localStorage.getItem('context')==='res'){
                if (!await fetchRestaurant())
                  throw redirect("/restaurant not found")
              }
              else
                  throw redirect("/contextproblem")
              console.log(useRestaurantStore.getState().restaurant)
              console.log(hasContextPermission(["restaurant.modify"]))
              if (!hasContextPermission(["restaurant.modify"]))
                throw redirect("/forebidden")
            },
            children: [
              {
                path: "address",
                Component: RegisterRestaurantAddress,
              },
              {
                path: "license",
                Component: RestaurantLicenseForm,
              },
              {
                path: 'timing',
                Component:RestaurantTiming
              }

            ],
          },
        ],
      },
    ]
  }

]

export default route
