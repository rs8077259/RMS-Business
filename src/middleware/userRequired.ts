import { useUserStore } from "@/store/userStore";
import type { RouterContextProvider } from "react-router";
import auth from "@/utils/auth";
import { createContext, redirect } from "react-router";
import type { user } from "@/types/user";

export const userContext = createContext<user|null>()

export default function userRequired(required = true, redirectUrl: null | string = null) {
  return async ({context}:{context:Readonly<RouterContextProvider>}) => {
    if (required) {
      if (await auth()) {
        context.set(userContext,useUserStore.getState().user)
        return
      }
      else {
        if (redirectUrl)
          throw redirect(redirectUrl)
        throw redirect('/login')
      }
    }
    else {
      if ((await auth())) {
        if (redirectUrl) {
          throw redirect(redirectUrl)
        }
        else
          throw Error("redirectUrl is needed, if required is set to false")
      }
      return
    }
  }
}
