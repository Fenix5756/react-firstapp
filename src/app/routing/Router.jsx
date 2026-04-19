import { useEffect, useState } from "react"
import { BASE_URL } from "../../shared/constants"

const getCurrentPath = () => {
  const pathname = window.location.pathname
  
  return pathname.startsWith(BASE_URL)
    ? pathname.slice(BASE_URL.length - 1) || '/'
    : pathname
}

export const useRoute = () => {
  const [path, setPath] = useState(getCurrentPath())

  useEffect(() => {
    const onLocationChange = () => {
      setPath(getCurrentPath())
    }

    window.addEventListener("popstate", onLocationChange)
    return () => window.removeEventListener("popstate", onLocationChange)
  }, [])

  return path
}

const matchPath = (path, route) => {
  const pathParts = path.split("/")
  const routeParts = route.split("/")

  if (pathParts.length !== routeParts.length) return null

  const params = {}

  for (let i = 0; i < routeParts.length; i++) {
    const routePaths = routeParts[i]
    const paramName = pathParts[i]

    if (routePaths.startsWith(":")) {
      params[routePaths.slice(1)] = paramName
    } else if (routePaths !== paramName) {
      return null
    }
  }

  return params
}

const Router = ({ routes }) => {
  const path = useRoute()

  for (const route in routes) {
    const params = matchPath(path, route)

    if (params) {
      const Page = routes[route]
      return <Page params={params} />
    }
  }

  const NotFound = routes["*"]
  return <NotFound />
}

export default Router