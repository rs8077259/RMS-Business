import { type RouteObject } from "react-router"
import userRequired from "./middleware/userRequired"
import Login from "./features/auth/components/Login"
import Register from "./features/auth/components/Register"
import AppLayout from "./pages/Layout"
import EmailVerify from "./pages/EmailVerify"
import Layout from "./features/restaurant/components/Dashboard/Layout"
import RegisterRestaurantAddress from "./features/restaurant/components/RegisterRestaurantAddress"
import RestaurantLicenseForm from "./features/restaurant/components/RestaurantLicenseForm"
import RestaurantTiming from "./features/restaurant/components/RestaurantTime"
import RegisterRestaurant from "./features/restaurant/components/RegisterRestaurant"
import hasPermission, { hasContextPermission } from "./utils/hasPermission"
import fetchRestaurant from "./utils/fetchrestaurant"
import Employees from "./features/restaurant/components/Employees"
import FoodMenu from "./features/restaurant/components/FoodMenu"
import OnBoard from "./pages/Onboard.page"
import { fetchBusiness } from "./utils/fetchBusiness"
import TestPayment from "./pages/TestPayment"
import EmployeeRequest from "./features/employee/pages/EmployeeRequest"

const route: RouteObject[] = [
  {
    path: "/",
    children: [
      {
        index: true,
        lazy: async () => {
          const { default: Component } = await import("./pages/Home")
          return{Component}
        }
    },
      {
        path: "onboard",
        Component: OnBoard,
      },
      {
        path: 'pricing',
        Component:TestPayment
      },

      {
        // unauthenticated user routes
        Component: AppLayout,
        middleware: [userRequired(false, "/dashboard/restaurant")],
        children: [
          {
            path: "login",
            Component: Login,
          },
          {
            path: "register",
            Component: Register,
          },

        ],
      },
      {
        //authenticated user routes
        middleware: [userRequired()],
        children: [
          {
            path: 'employee',
            children: [
              {
                path: 'request/:id/:token',
                Component: EmployeeRequest
              }
            ]
          },
          {
            //restaurant setup
            path: "restaurant",

            Component: AppLayout,
            children: [
              {
                loader: () => {
                  if (!hasPermission(["restaurant.create"])) {
                    throw new Response("Forebidden", {
                      status: 403,
                      statusText:
                        "premission to create a restaurnat is not available",
                    })
                  }
                },
                path: "register",
                Component: RegisterRestaurant,
              },
              {
                path: ":id",
                loader: async function ({ params }) {
                  await fetchRestaurant(params.id)
                  if (!hasContextPermission(["restaurant.modify"])) {
                    throw new Response("Forbidden", {
                      status: 403,
                      statusText:
                        "You don't have permission to midfy the restaurant",
                    })
                  }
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
                    path: "timing",
                    Component: RestaurantTiming,
                  },
                ],
              },
            ],
          },
          {
            //mail varification route
            path: "email/verify/:id/:token",
            Component: EmailVerify,
          },
          {
            //dashboard
            path: "dashboard",
            children: [
              {
                path: "restaurant",
                Component: Layout,
                loader: async function () {
                  await fetchBusiness()
                },
                children: [
                  {
                    path: ":id",
                    children: [
                      {
                        path: "users",
                        Component: Employees,
                      },
                      {
                        path: "menu",
                        Component: FoodMenu,
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]
export default route
