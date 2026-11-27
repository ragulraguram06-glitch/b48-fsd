const express = require ("express")
const router = express.Router()
const authsec = require ("../securtiy/userauth.security")

router.post("/register",authsec.registerapi);
router.post("/login",authsec.loginapi);

module.exports = router