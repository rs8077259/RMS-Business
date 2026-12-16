import { type RouteObject } from "react-router"
import userRequired from "./middleware/userRequired"
import Login from "./features/auth/components/Login"
import Register from "./features/auth/components/Register"
import AppLayout from "./pages/Layout"
import EmailVerify from "./pages/EmailVerify"
import RegisterRestaurantAddress from "./features/restaurant/pages/RegisterRestaurantAddress"
import RestaurantLicenseForm from "./features/restaurant/pages/RestaurantLicenseForm"
import RestaurantTiming from "./features/restaurant/pages/RestaurantTime"
import RegisterRestaurant from "./features/restaurant/pages/RegisterRestaurant"
import hasPermission, { hasContextPermission } from "./utils/hasPermission"
import fetchRestaurant from "./utils/fetchrestaurant"
import Employees from "./features/restaurant/pages/Employees"
import FoodMenu from "./features/restaurant/components/FoodMenu"
import OnBoard from "./pages/Onboard.page"
import { fetchBusiness } from "./utils/fetchBusiness"
import TestPayment from "./pages/TestPayment"
import EmployeeRequest from "./features/employee/pages/EmployeeRequest"
import DashboardIndexPage from "./pages/DashboardIndex"
import AuthLayout from "./features/auth/pages/Layout"
import { redirect } from "react-router"
import Order from "./features/restaurant/components/Orders"
import RegisterFranchise from "./features/franchise/pages/RegisterFranchise"
import FraLayout from "./pages/FraLayout"
import RegisterFranchiseAddress from "./features/franchise/pages/RegisterRestaurantAddress"
import fetchFranchise from "./utils/fetchFrancise"
import FranchiseLicenseForm from "./features/franchise/pages/RestaurantLicenseForm"
import RestaurantLayout from "./features/restaurant/components/Dashboard/RestaurantDashboardLayout"
import FranchiseLayout from "./features/franchise/components/FranchiseDashboardLayout"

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
        Component: AuthLayout,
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
            path: 'franchise',
            Component:FraLayout,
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
                Component: RegisterFranchise,
              },
              {
                path: ":id",
                loader: async function ({ params }) {
                  await fetchFranchise(params.id)
                  if (!hasContextPermission(["franchise.modify"],'fra')) {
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
                    Component: RegisterFranchiseAddress,
                  },
                  {
                    path: "license",
                    Component: FranchiseLicenseForm,
                  },]
              }
            ]

          }
          ,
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

            //loader: subscribe,//attention needed,
            children: [
              {
                path: "franchise",
                Component:FranchiseLayout,
                loader: async function () {
                  await fetchBusiness()
                },
                children: [
                  {
                    path: ":id",
                    children: [
                      {
                        index: true,
                        Component:DashboardIndexPage,
                    },
                      {
                        middleware: [() => {
                          if(!hasContextPermission(['user.view'])){
                            throw redirect("../")
                          }
                        }],
                        path: "users",
                        Component: Employees,
                      },
                      {
                        middleware: [() => {
                          if(!hasContextPermission(['menu.view'])){
                            throw redirect("../")
                          }
                        }],
                        path: "menu",
                        Component: FoodMenu,
                      },
                      {
                        middleware: [() => {
                          if(!hasContextPermission(['order.process'])){
                            throw redirect("../")
                          }
                        }],
                        path: 'orders',
                        Component:Order

                      }
                    ],
                  },
                ],
              },
              {
                path: "restaurant",
                Component:RestaurantLayout,
                loader: async function () {
                  await fetchBusiness()
                },
                children: [
                  {
                    path: ":id",
                    children: [
                      {
                        index: true,
                        Component:DashboardIndexPage,
                    },
                      {
                        middleware: [() => {
                          if (!hasContextPermission(['user.view'])) {
                            console.log('hello');
                            throw redirect("../")
                          }
                        }],
                        path: "users",
                        Component: Employees,
                      },
                      {
                        middleware: [() => {
                          if(!hasContextPermission(['menu.view'])){
                            throw redirect("../")
                          }
                        }],
                        path: "menu",
                        Component: FoodMenu,
                      },
                      {
                        middleware: [() => {
                          if(!hasContextPermission(['order.process'])){
                            throw redirect("../")
                          }
                        }],
                        path: 'orders',
                        Component:Order

                      }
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
