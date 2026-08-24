type tokenData = {
  access_token: string,
  refresh_token: string,
  access_token_exp: number,
  refresh_token_exp:number
}

export default async function setTimeToLocalStorage(tokendata: tokenData) {
   localStorage.setItem(
    "access_token_exp",
    (tokendata["access_token_exp"]*1000 as unknown)as string
  )
  localStorage.setItem(
    "refresh_token_exp",
    (tokendata["refresh_token_exp"]*1000 as unknown) as string
  )
}
