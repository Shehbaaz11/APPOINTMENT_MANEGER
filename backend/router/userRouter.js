import express from 'express';

import { addNewDoctor, addNewadmin, getAllDoctor, getAllUserDetail, login, logoutAdmin, logoutDoctor, logoutPatient, patientRegister } from '../controller/userController.js';

import {isAuthenticatedAdmin,isAuthenticatedDoctor,isAuthenticatedPatient} from '../middleware/auth.js'

const router = express.Router();


router.post("/patient/register",patientRegister);
router.post("/login",login);
router.post("/admin/addnew",isAuthenticatedAdmin,addNewadmin);

router.get("/doctors",getAllDoctor);

router.get("/admin/me",isAuthenticatedAdmin,getAllUserDetail)
router.get("/patient/me",isAuthenticatedPatient,getAllUserDetail)
router.get("/doctor/me",isAuthenticatedDoctor,getAllUserDetail)

router.get("/admin/logout",isAuthenticatedAdmin,logoutAdmin)
router.get("/patient/logout",isAuthenticatedPatient,logoutPatient)
router.get("/doctor/logout",isAuthenticatedDoctor,logoutDoctor)


router.post("/doctor/addnew",isAuthenticatedAdmin,addNewDoctor)


export default router;