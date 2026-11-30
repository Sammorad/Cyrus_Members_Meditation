const Router = require("express")
const routes = Router()
const control = require("../controller/control")

routes.get("/sign-up", control.getSignup)
routes.get("/", control.getIndex)
routes.post("/sign-up", control.postSignup)

module.exports = routes;