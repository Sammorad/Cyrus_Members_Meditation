const Router = require("express")
const routes = Router()
const control = require("../controller/control")

routes.get("/sign-up", control.getSignup)
routes.get("/", control.getIndex)
routes.post("/sign-up", control.postSignup)
routes.get("/create-messages", control.getCreateMessages)
routes.get("/log-in", control.login)
routes.get("/log-out", control.logout)
routes.post("/create-messages", control.postMessage)
routes.get("/delete/:id", control.delMessage)


module.exports = routes;